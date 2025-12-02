import React from 'react';

export default ({ nodes }) => {
  return (
    <div className="node-info-panel">
      <h3>画布节点信息</h3>
      {nodes.map((node) => (
        <div key={node.id} style={{ marginBottom: '10px', fontSize: '12px' }}>
          <div><strong>ID:</strong> {node.id}</div>
          <div><strong>类型:</strong> {node.type}</div>
          <div><strong>位置:</strong> X: {node.position.x.toFixed(2)}, Y: {node.position.y.toFixed(2)}</div>
        </div>
      ))}
    </div>
  );
};
