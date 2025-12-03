import React from 'react';
import './ContextMenu.css';

const ContextMenu = ({ x, y, onClose, onEdit, onDelete, onCopy }) => {
  return (
    <div className="context-menu" style={{ top: y, left: x }}>
      <div className="context-menu-item" onClick={onEdit}>打开（编辑）</div>
      <div className="context-menu-item" onClick={onDelete}>删除</div>
      <div className="context-menu-item" onClick={onCopy}>拷贝</div>
    </div>
  );
};

export default ContextMenu;
