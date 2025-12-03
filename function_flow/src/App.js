import React, { useState, useRef, useCallback } from 'react';
import ContextMenu from './ContextMenu';
import ReactFlow, {
  ReactFlowProvider,
  addEdge,
  useNodesState,
  useEdgesState,
  Controls,
  MiniMap,
  Background,
  Handle,
  Position,
} from 'reactflow';
import 'reactflow/dist/style.css';

import Sidebar from './Sidebar';
import { getCorrectNodeType } from './algorithmConfig';
import MenuBar from './MenuBar';
import NodeInfoPanel from './NodeInfoPanel';
import LogPanel from './LogPanel';
import NodeDetailModal from './NodeDetailModal';
import NodeEditModal from './NodeEditModal';

import './App.css';
import './dnd.css';

const initialNodes = [
  {
    id: '1',
    type: 'WaveformNode',
    data: { label: '正弦函数' },
    position: { x: 250, y: 5 },
  },
];

let id = 0;
const getId = () => `dndnode_${id++}`;

const DnDFlow = () => {
  const [selectedNodeIds, setSelectedNodeIds] = useState([]);
  const reactFlowWrapper = useRef(null);
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [contextMenu, setContextMenu] = useState(null);
  const [editingNode, setEditingNode] = useState(null);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);
  const [detailNode, setDetailNode] = useState(null);
  const [logs, setLogs] = useState([]);

  const onConnect = useCallback((params) => setEdges((eds) => addEdge(params, eds)), [setEdges]);

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();

      const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
      const type = event.dataTransfer.getData('application/reactflow');
      const label = event.dataTransfer.getData('application/reactflow-label');

      if (typeof type === 'undefined' || !type) {
        return;
      }

      const position = reactFlowInstance.project({
        x: event.clientX - reactFlowBounds.left,
        y: event.clientY - reactFlowBounds.top,
      });
      const newNode = {
        id: getId(),
        type,
        position,
        data: { label: label || `${type}` },
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [reactFlowInstance, setNodes]
  );

  // 运行工作流
  const handleRunFlow = async () => {
    const { getAlgorithmConfig } = await import('./algorithmConfig');
    
    // 转换节点：将前端节点类型转换为后端算法名称
    const convertedNodes = nodes.map(node => {
      const config = getAlgorithmConfig(node.data.label);
      
      // 确保每个节点都有有效的 type 和 nodeName
      const nodeType = config ? config.type : node.type;
      const nodeName = config ? config.nodeName : node.data.label;
      
      if (!nodeType) {
        console.error(`节点 ${node.id} (${node.data.label}) 缺少 type 配置`, config);
      }
      if (!nodeName) {
        console.error(`节点 ${node.id} (${node.data.label}) 缺少 nodeName 配置`, config);
      }
      
      return {
        id: node.id,
        type: nodeType,
        nodeName: nodeName,
        data: {
          label: node.data.label,
          ...node.data
        }
      };
    });

    // 构建图的邻接关系映射，用于追踪每个节点的上游节点
    const nodeInputMap = {}; // { nodeId: [sourceNodeIds] }
    const nodeOutputMap = {}; // { nodeId: [targetNodeIds] }
    
    nodes.forEach(node => {
      nodeInputMap[node.id] = [];
      nodeOutputMap[node.id] = [];
    });

    edges.forEach(edge => {
      nodeInputMap[edge.target] = nodeInputMap[edge.target] || [];
      nodeInputMap[edge.target].push(edge.source);
      
      nodeOutputMap[edge.source] = nodeOutputMap[edge.source] || [];
      nodeOutputMap[edge.source].push(edge.target);
    });

    // 识别输出节点及其直接上游节点
    const outputNodeResultMap = {}; // { outputNodeId: { sourceNodeId, sourceLabel } }
    
    convertedNodes.forEach(node => {
      if (node.type === 'OutputNode') {
        const sources = nodeInputMap[node.id];
        if (sources && sources.length > 0) {
          // 获取直接输入源
          const sourceId = sources[0];
          const sourceNode = nodes.find(n => n.id === sourceId);
          outputNodeResultMap[node.id] = {
            sourceId: sourceId,
            sourceLabel: sourceNode ? sourceNode.data.label : 'Unknown'
          };
        }
      }
    });

    const flowGraph = {
      nodes: convertedNodes,
      edges: edges.map(({ id, source, target }) => ({ source, target })),
    };

    const logMessage = (msg) => setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`]);

    logMessage("🚀 启动工作流执行...");
    logMessage(`节点数: ${convertedNodes.length}, 连接数: ${edges.length}`);

    // 验证工作流有效性
    if (convertedNodes.length === 0) {
      logMessage("✗ 错误: 画布中没有节点");
      return;
    }

    try {
      // 先检查后端健康状态
      logMessage("🔍 检查后端服务...");
      const healthResponse = await fetch('http://localhost:8000/api/health', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!healthResponse.ok) {
        throw new Error(`后端服务不可用 (状态码: ${healthResponse.status})`);
      }

      const health = await healthResponse.json();
      logMessage(`✓ 后端就绪 (已加载 ${health.algorithms_count} 个算法)`);

      // 执行工作流
      logMessage("⚙️  发送工作流到后端...");
      const response = await fetch('http://localhost:8000/api/run-flow', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(flowGraph),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`HTTP ${response.status}: ${errorText}`);
      }

      const result = await response.json();
      
      if (result.status === 'error') {
        throw new Error(result.error);
      }

      logMessage(`✅ 工作流执行成功`);
      
      // 重新运行后端流程，这次为每个输出节点单独收集结果
      // 策略：为每个输出节点构建单独的子图，从其上游节点开始执行
      const resultCache = new Map(); // 缓存已执行的节点结果
      
      for (const [outputNodeId, sourceInfo] of Object.entries(outputNodeResultMap)) {
        const sourceId = sourceInfo.sourceId;
        const outputNode = nodes.find(n => n.id === outputNodeId);
        
        // 如果源节点已在缓存中，直接使用
        if (resultCache.has(sourceId)) {
          const cachedResult = resultCache.get(sourceId);
          onNodeDataChange(outputNodeId, {
            waveformData: JSON.stringify(cachedResult, null, 2)
          });
          logMessage(`📊 结果已填充到 "${outputNode.data.label}" (来自 "${sourceInfo.sourceLabel}")`);
        } else {
          // 构建从源节点到输出节点的最小子图
          const subflowNodes = buildSubflowNodes(sourceId, outputNodeId, convertedNodes, nodeOutputMap, nodes);
          const subflowEdges = buildSubflowEdges(sourceId, outputNodeId, edges);
          
          if (subflowNodes.length > 0) {
            try {
              // 执行子流程
              const subflowResult = await executeSubflow(
                { nodes: subflowNodes, edges: subflowEdges },
                logMessage
              );
              
              // 缓存结果
              resultCache.set(sourceId, subflowResult);
              
              // 填充到输出节点
              onNodeDataChange(outputNodeId, {
                waveformData: JSON.stringify(subflowResult, null, 2)
              });
              
              logMessage(`📊 结果已填充到 "${outputNode.data.label}" (来自 "${sourceInfo.sourceLabel}")`);
            } catch (subflowError) {
              logMessage(`⚠ 子流程执行失败: ${subflowError.message}`);
            }
          }
        }
      }

      logMessage(`✨ 所有输出节点已更新`);
    } catch (error) {
      logMessage(`❌ 执行失败: ${error.message}`);
      logMessage(`💡 提示: 确保后端服务在 http://localhost:8000 运行`);
      console.error("Detailed error:", error);
    }
  };

  // 辅助函数：构建从源节点到输出节点的子图节点列表
  const buildSubflowNodes = (sourceId, outputId, allConvertedNodes, outputMap, allNodes) => {
    const visited = new Set();
    const subflowNodes = [];
    
    const traverse = (nodeId) => {
      if (visited.has(nodeId)) return;
      visited.add(nodeId);
      
      const node = allConvertedNodes.find(n => n.id === nodeId);
      if (node) {
        subflowNodes.push(node);
      }
      
      // 向下遍历到输出节点
      const targets = outputMap[nodeId] || [];
      for (const targetId of targets) {
        if (targetId === outputId || !visited.has(targetId)) {
          traverse(targetId);
        }
      }
    };
    
    traverse(sourceId);
    return subflowNodes;
  };

  // 辅助函数：构建子图边列表
  const buildSubflowEdges = (sourceId, outputId, allEdges) => {
    const subflowNodeIds = new Set();
    
    // 收集路径上的所有节点
    const findPath = (currentId, targetId, visited = new Set()) => {
      if (currentId === targetId) {
        subflowNodeIds.add(currentId);
        return true;
      }
      
      visited.add(currentId);
      
      const nextEdges = allEdges.filter(e => e.source === currentId && !visited.has(e.target));
      for (const edge of nextEdges) {
        if (findPath(edge.target, targetId, visited)) {
          subflowNodeIds.add(currentId);
          return true;
        }
      }
      
      return false;
    };
    
    findPath(sourceId, outputId);
    
    // 返回涉及子图节点的边
    return allEdges.filter(
      edge => subflowNodeIds.has(edge.source) && subflowNodeIds.has(edge.target)
    );
  };

  // 辅助函数：执行子流程
  const executeSubflow = async (subflow, logMessage) => {
    const response = await fetch('http://localhost:8000/api/run-flow', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(subflow),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`HTTP ${response.status}: ${errorText}`);
    }

    const result = await response.json();
    
    if (result.status === 'error') {
      throw new Error(result.error);
    }
    
    return result.result;
  };

  const onNodeDoubleClick = useCallback((event, node) => {
    setDetailNode(node);
  }, []);

  const onCloseDetailModal = () => {
    setDetailNode(null);
  };

  const handleAddNode = (type, label) => {
    if (!reactFlowInstance) return;
    const bounds = reactFlowWrapper.current.getBoundingClientRect();
    const center = reactFlowInstance.project({
      x: bounds.width / 2,
      y: bounds.height / 2,
    });
    const newNode = {
      id: getId(),
      type,
      position: center,
      data: { label: label || `${type} node` },
    };
    setNodes((nds) => nds.concat(newNode));
  };

  const onNodeContextMenu = useCallback((event, node) => {
    event.preventDefault();
    setContextMenu({
      nodeId: node.id,
      x: event.clientX,
      y: event.clientY,
    });
  }, []);

  const handleEdit = () => {
    const nodeToEdit = nodes.find((n) => n.id === contextMenu.nodeId);
    if (nodeToEdit) {
      setEditingNode(nodeToEdit);
    }
    setContextMenu(null);
  };

  const handleEditModalSave = (nodeId, newData) => {
    onNodeDataChange(nodeId, newData);
  };

  const handleEditModalClose = () => {
    setEditingNode(null);
  };

  const handleDelete = () => {
    setNodes((nds) => nds.filter((n) => n.id !== contextMenu.nodeId));
    setContextMenu(null);
  };

  const handleCopy = () => {
    setNodes((nds) => {
      const node = nds.find((n) => n.id === contextMenu.nodeId);
      if (!node) return nds;
      const newNode = {
        ...node,
        id: getId(),
        position: { x: node.position.x + 40, y: node.position.y + 40 },
      };
      return nds.concat(newNode);
    });
    setContextMenu(null);
  };

  const handleCloseMenu = () => setContextMenu(null);

  // 文件导入处理：为 FileImportNode 打开文件选择并读取内容
  const handleFileImport = (nodeId) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.txt,text/plain';
    input.onchange = (ev) => {
      const file = ev.target.files && ev.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const text = reader.result;
        // 将文件数据写入节点 data
        setNodes((nds) => nds.map((n) => (n.id === nodeId ? { ...n, data: { ...n.data, fileName: file.name, fileContent: text } } : n)));
      };
      reader.readAsText(file);
    };
    input.click();
  };

  function DefaultNode({ id, data, selected, xPos, yPos, ...props }) {
    const isFileImport = getCorrectNodeType(data.label) === 'FileImportNode';

    const handleDoubleClick = (e) => {
      e.stopPropagation();
      if (isFileImport) {
        handleFileImport(id);
      }
    };

    return (
      <div
        style={{
          border: selected ? '2px solid #1976d2' : '1px solid #1a192b',
          borderRadius: 2,
          background: '#fff',
          padding: '1px 3px',
          minWidth: 6,
          minHeight: 8,
          fontSize: 6,
          boxShadow: selected ? '0 0 6px #1976d2' : 'none',
          cursor: 'pointer',
        }}
        onContextMenu={data.onContextMenu}
        onDoubleClick={handleDoubleClick}
        title={isFileImport ? '双击导入 .txt 文件' : undefined}
      >
        {data.label}
        <Handle type="target" position={Position.Top} />
        <Handle type="source" position={Position.Bottom} />
      </div>
    );
  }

  const nodeTypes = { default: DefaultNode, input: DefaultNode, output: DefaultNode };

  React.useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.key === 'Delete' || e.key === 'Backspace') && selectedNodeIds.length > 0) {
        setNodes((nds) => nds.filter((n) => !selectedNodeIds.includes(n.id)));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedNodeIds, setNodes]);

  const onSelectionChange = useCallback(({ nodes }) => {
    setSelectedNodeIds(nodes.map((n) => n.id));
  }, []);

  const onNodeDataChange = (nodeId, newData) => {
    setNodes((nds) =>
      nds.map((node) => {
        if (node.id === nodeId) {
          node.data = { ...node.data, ...newData };
        }
        return node;
      })
    );
  };

  return (
    <div className="app-layout">
      <MenuBar onRunFlow={handleRunFlow} />
      <div className="main-content">
        <NodeInfoPanel nodes={nodes} onNodeDataChange={onNodeDataChange} />
        <div className="reactflow-wrapper" ref={reactFlowWrapper}>
          <ReactFlow
            nodes={nodes.map((n) => ({ ...n, data: { ...n.data, onContextMenu: (e) => onNodeContextMenu(e, n) } }))}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onInit={setReactFlowInstance}
            onDrop={onDrop}
            onDragOver={onDragOver}
            onNodeDoubleClick={onNodeDoubleClick}
            fitView
            nodeTypes={nodeTypes}
            onSelectionChange={onSelectionChange}
          >
            <Controls />
            <MiniMap />
            <Background variant="dots" gap={12} size={1} />
          </ReactFlow>
          {contextMenu && (
            <ContextMenu
              x={contextMenu.x}
              y={contextMenu.y}
              onClose={handleCloseMenu}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onCopy={handleCopy}
            />
          )}
        </div>
        <Sidebar addNode={handleAddNode} />
      </div>
      <LogPanel logs={logs} />
      {detailNode && (
        <NodeDetailModal node={detailNode} onClose={onCloseDetailModal} />
      )}
      {editingNode && (
        <NodeEditModal node={editingNode} onClose={handleEditModalClose} onSave={handleEditModalSave} />
      )}
    </div>
  );
};

export default function App() {
  return (
    <ReactFlowProvider>
      <DnDFlow />
    </ReactFlowProvider>
  );
}
