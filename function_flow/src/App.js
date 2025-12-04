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
      // avoid overlapping existing nodes
      const getNonOverlappingPosition = (pos, existingNodes, minDist = 80) => {
        const isTooClose = (p) => existingNodes.some((n) => {
          if (!n.position) return false;
          const dx = n.position.x - p.x;
          const dy = n.position.y - p.y;
          return Math.hypot(dx, dy) < minDist;
        });

        if (!isTooClose(pos)) return pos;

        // spiral search offsets
        const step = 40;
        let radius = step;
        for (let k = 1; k < 50; k++) {
          for (let dx = -radius; dx <= radius; dx += step) {
            for (let dy = -radius; dy <= radius; dy += step) {
              const candidate = { x: pos.x + dx, y: pos.y + dy };
              if (!isTooClose(candidate)) return candidate;
            }
          }
          radius += step;
        }
        return pos; // fallback
      };

      const safePos = getNonOverlappingPosition(position, nodes);

      const newNode = {
        id: getId(),
        type,
        position: safePos,
        data: { label: label || `${type}` },
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [reactFlowInstance, setNodes]
  );

  // 运行工作流
  const handleRunFlow = async () => {
    const { getAlgorithmConfig } = await import('./algorithmConfig');
    
    const convertedNodes = nodes.map(node => {
      const config = getAlgorithmConfig(node.data.label);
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

    const nodeInputMap = {};
    const nodeOutputMap = {};
    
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

    const outputNodeResultMap = {};
    
    convertedNodes.forEach(node => {
      if (node.type === 'OutputNode') {
        const sources = nodeInputMap[node.id];
        if (sources && sources.length > 0) {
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

    if (convertedNodes.length === 0) {
      logMessage("✗ 错误: 画布中没有节点");
      return;
    }

    try {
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
      
      const resultCache = new Map();
      
      for (const [outputNodeId, sourceInfo] of Object.entries(outputNodeResultMap)) {
        const sourceId = sourceInfo.sourceId;
        const outputNode = nodes.find(n => n.id === outputNodeId);
        
        if (resultCache.has(sourceId)) {
          const cachedResult = resultCache.get(sourceId);
          onNodeDataChange(outputNodeId, {
            waveformData: JSON.stringify(cachedResult, null, 2)
          });
          logMessage(`📊 结果已填充到 "${outputNode.data.label}" (来自 "${sourceInfo.sourceLabel}")`);
        } else {
          const subflowNodes = buildSubflowNodes(sourceId, outputNodeId, convertedNodes, nodeOutputMap, nodes);
          const subflowEdges = buildSubflowEdges(sourceId, outputNodeId, edges);
          
          if (subflowNodes.length > 0) {
            try {
              const subflowResult = await executeSubflow(
                { nodes: subflowNodes, edges: subflowEdges },
                logMessage
              );
              
              resultCache.set(sourceId, subflowResult);
              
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

  const buildSubflowEdges = (sourceId, outputId, allEdges) => {
    const subflowNodeIds = new Set();
    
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
    
    return allEdges.filter(
      edge => subflowNodeIds.has(edge.source) && subflowNodeIds.has(edge.target)
    );
  };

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

  // 图片导入处理：为 5.1加载图片 节点打开图片选择并读取为 DataURL（以用于预览）
  const handleImageImport = (nodeId) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (ev) => {
      const file = ev.target.files && ev.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const dataUrl = reader.result;
        // 将图片文件名和 DataURL 写入节点 data
        setNodes((nds) => nds.map((n) => (n.id === nodeId ? { ...n, data: { ...n.data, imageName: file.name, imageDataUrl: dataUrl } } : n)));
      };
      reader.readAsDataURL(file);
    };
    input.click();
  };

  const onNodeDoubleClick = useCallback((event, node) => {
    // 双击节点打开编辑模态框
    console.log('双击节点:', node.data.label);
    setEditingNode(node);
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
    // avoid overlapping with existing nodes
    const getNonOverlappingPosition = (pos, existingNodes, minDist = 80) => {
      const isTooClose = (p) => existingNodes.some((n) => {
        if (!n.position) return false;
        const dx = n.position.x - p.x;
        const dy = n.position.y - p.y;
        return Math.hypot(dx, dy) < minDist;
      });

      if (!isTooClose(pos)) return pos;

      const step = 40;
      let radius = step;
      for (let k = 1; k < 50; k++) {
        for (let dx = -radius; dx <= radius; dx += step) {
          for (let dy = -radius; dy <= radius; dy += step) {
            const candidate = { x: pos.x + dx, y: pos.y + dy };
            if (!isTooClose(candidate)) return candidate;
          }
        }
        radius += step;
      }
      return pos;
    };

    const safePos = getNonOverlappingPosition(center, nodes);
    const newNode = {
      id: getId(),
      type,
      position: safePos,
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

  const handleDetail = () => {
    const nodeToShow = nodes.find((n) => n.id === contextMenu.nodeId);
    if (nodeToShow) {
      setDetailNode(nodeToShow);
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
    const node = nodes.find((n) => n.id === contextMenu.nodeId);
    if (!node) {
      setContextMenu(null);
      return;
    }

    // compute a non-overlapping position for the copied node
    const desired = { x: node.position.x + 40, y: node.position.y + 40 };
    const getNonOverlappingPosition = (pos, existingNodes, minDist = 80) => {
      const isTooClose = (p) => existingNodes.some((n) => {
        if (!n.position) return false;
        const dx = n.position.x - p.x;
        const dy = n.position.y - p.y;
        return Math.hypot(dx, dy) < minDist;
      });

      if (!isTooClose(pos)) return pos;

      const step = 40;
      let radius = step;
      for (let k = 1; k < 50; k++) {
        for (let dx = -radius; dx <= radius; dx += step) {
          for (let dy = -radius; dy <= radius; dy += step) {
            const candidate = { x: pos.x + dx, y: pos.y + dy };
            if (!isTooClose(candidate)) return candidate;
          }
        }
        radius += step;
      }
      return pos;
    };

    const safePos = getNonOverlappingPosition(desired, nodes);

    const newNode = {
      ...node,
      id: getId(),
      position: safePos,
    };

    setNodes((nds) => nds.concat(newNode));
    setContextMenu(null);
  };

  const handleCloseMenu = () => setContextMenu(null);


  function DefaultNode({ id, data, selected, xPos, yPos, ...props }) {
    const isFileImport = getCorrectNodeType(data.label) === 'FileImportNode';

    const handleDoubleClick = (e) => {
      // For FileImportNode, intercept double-click to open file selector
        if (isFileImport) {
          e.stopPropagation();
          handleFileImport(id);
          return;
        }

        // For 5.1加载图片 node label, open image selector on double-click
        if (data && data.label === '5.1加载图片') {
          e.stopPropagation();
          handleImageImport(id);
          return;
        }
      // For other node types, allow event to bubble so ReactFlow's
      // onNodeDoubleClick (which opens the edit modal) is invoked.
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

  // 导出画布节点与连线到本地文件（JSON）——支持选择存储路径（使用 File System Access API），并向后备为传统下载
  const handleExportCanvas = async () => {
    try {
      const exportData = {
        nodes: nodes.map(n => ({ id: n.id, type: n.type, position: n.position, data: { ...n.data } })),
        edges: edges.map(e => ({ source: e.source, target: e.target }))
      };
      const content = JSON.stringify(exportData, null, 2);

      // 优先使用现代的 Save File Picker（Chromium-based browsers）
      if (window.showSaveFilePicker) {
        try {
          const opts = {
            types: [
              {
                description: 'JSON 文件',
                accept: { 'application/json': ['.json'] },
              },
            ],
            suggestedName: 'canvas_export.json',
          };
          const handle = await window.showSaveFilePicker(opts);
          const writable = await handle.createWritable();
          await writable.write(content);
          await writable.close();
          // 可选：inform user
          alert(`已保存到: ${handle.name}`);
          return;
        } catch (err) {
          // 如果用户取消选择或发生错误，回退到传统下载
          if (err && err.name === 'AbortError') {
            console.log('用户取消了保存对话框，回退到下载。');
          } else {
            console.warn('使用 showSaveFilePicker 保存时发生错误，回退到下载：', err);
          }
        }
      }

      // 后备：创建隐藏链接触发浏览器下载
      const blob = new Blob([content], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'canvas_export.json';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('导出失败', err);
      alert('导出画布失败，请查看控制台错误信息。');
    }
  };

  // 从本地 JSON 文件加载节点与连线到画布（会为导入节点分配新 id 并避免与现有节点重叠）
  const handleImportCanvas = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/json,application/*+json,.json';
    input.onchange = (ev) => {
      const file = ev.target.files && ev.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          const importedNodes = Array.isArray(parsed.nodes) ? parsed.nodes : [];
          const importedEdges = Array.isArray(parsed.edges) ? parsed.edges : [];

          // map old id -> new id
          const idMap = {};
          const newNodes = importedNodes.map((n, idx) => {
            const newId = getId();
            idMap[n.id] = newId;
            // compute a safe position near the imported position
            const desired = n.position || { x: 50 + idx * 30, y: 50 + idx * 30 };
            const isTooClose = (p) => nodes.some((existing) => {
              if (!existing.position) return false;
              const dx = existing.position.x - p.x;
              const dy = existing.position.y - p.y;
              return Math.hypot(dx, dy) < 80;
            });
            let safePos = desired;
            if (isTooClose(desired)) {
              // simple spiral/offset search
              const step = 40;
              let radius = step;
              outer: for (let k = 1; k < 30; k++) {
                for (let dx = -radius; dx <= radius; dx += step) {
                  for (let dy = -radius; dy <= radius; dy += step) {
                    const candidate = { x: desired.x + dx, y: desired.y + dy };
                    if (!isTooClose(candidate)) {
                      safePos = candidate;
                      break outer;
                    }
                  }
                }
                radius += step;
              }
            }

            return {
              id: newId,
              type: n.type || 'default',
              position: safePos,
              data: { ...(n.data || {}), label: (n.data && n.data.label) || n.type || '导入节点' }
            };
          });

          const newEdges = importedEdges.map(e => ({ source: idMap[e.source] || e.source, target: idMap[e.target] || e.target }));

          setNodes((nds) => nds.concat(newNodes));
          setEdges((eds) => eds.concat(newEdges));
        } catch (err) {
          console.error('解析导入文件失败', err);
          alert('导入文件解析失败，请检查文件格式。');
        }
      };
      reader.readAsText(file);
    };
    input.click();
  };

  return (
    <div className="app-layout">
      <MenuBar onRunFlow={handleRunFlow} onExportCanvas={handleExportCanvas} onImportCanvas={handleImportCanvas} />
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
              onDetail={handleDetail}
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
