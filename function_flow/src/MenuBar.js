import React from 'react';

export default ({ onRunFlow }) => {
  return (
    <div className="menu-bar">
      <span>工作流编排</span>
      <button onClick={onRunFlow} style={{ marginLeft: 'auto', padding: '5px 10px', cursor: 'pointer' }}>
        运行
      </button>
    </div>
  );
};
