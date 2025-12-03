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
import MenuBar from './MenuBar';
import NodeInfoPanel from './NodeInfoPanel';
import LogPanel from './LogPanel';

import './App.css';
import './dnd.css';

const initialNodes = [
  {
    id: '1',
    type: 'input',
    data: { label: '输入节点' },
    position: { x: 250, y: 5 },
  },
];

let id = 0;
const getId = () => `dndnode_${id++}`;

const DnDFlow = () => {
    // 记录选中节点
    const [selectedNodeIds, setSelectedNodeIds] = useState([]);

  const reactFlowWrapper = useRef(null);
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [contextMenu, setContextMenu] = useState(null); // { nodeId, x, y }
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);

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

      // check if the dropped element is valid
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
        data: { label: `${type} node` },
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [reactFlowInstance, setNodes]
  );

  // 新增：点击节点添加到画布
  const handleAddNode = (type, label) => {
    if (!reactFlowInstance) return;
    // 默认添加到画布中心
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

  // 右键菜单事件
  const onNodeContextMenu = useCallback((event, node) => {
    event.preventDefault();
    setContextMenu({
      nodeId: node.id,
      x: event.clientX,
      y: event.clientY,
    });
  }, []);

  // 编辑、删除、复制操作
  const handleEdit = () => {
    // 可扩展为弹窗编辑
    alert('编辑节点 ' + contextMenu.nodeId);
    setContextMenu(null);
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

  // 关闭菜单
  const handleCloseMenu = () => setContextMenu(null);


  // 自定义默认节点，注入右键事件
  function DefaultNode({ id, data, selected, xPos, yPos, ...props }) {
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
      >
        {data.label}
        <Handle type="target" position={Position.Top} />
        <Handle type="source" position={Position.Bottom} />
      </div>
    );
  }
  const nodeTypes = { default: DefaultNode, input: DefaultNode, output: DefaultNode };

  // 监听键盘Delete删除选中节点
  React.useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.key === 'Delete' || e.key === 'Backspace') && selectedNodeIds.length > 0) {
        setNodes((nds) => nds.filter((n) => !selectedNodeIds.includes(n.id)));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedNodeIds, setNodes]);

  // 选中节点变化
  const onSelectionChange = useCallback(({ nodes }) => {
    setSelectedNodeIds(nodes.map((n) => n.id));
  }, []);

  return (
    <div className="app-layout">
      <MenuBar />
      <div className="main-content">
        <NodeInfoPanel nodes={nodes} />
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
            fitView
            nodeTypes={nodeTypes}
            onSelectionChange={onSelectionChange}
            // 通过 data 传递 onContextMenu
            // 但默认节点需在 DefaultNode 里处理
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
      <LogPanel />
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
