import React from 'react';

export default ({ onRunFlow, onExportCanvas, onImportCanvas }) => {
  return (
    <div className="menu-bar">
      <span>工作流编排</span>
      <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
        <button onClick={onExportCanvas} style={{ padding: '5px 10px', cursor: 'pointer' }} title="导出画布节点到本地文件">
          存储画布节点到文件
        </button>
        <button onClick={onImportCanvas} style={{ padding: '5px 10px', cursor: 'pointer' }} title="从本地文件加载节点到画布">
          加载文件到画布
        </button>
        <button onClick={onRunFlow} style={{ padding: '5px 10px', cursor: 'pointer' }}>
          运行
        </button>
      </div>
    </div>
  );
};
