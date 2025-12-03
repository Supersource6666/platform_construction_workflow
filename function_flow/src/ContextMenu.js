import React from 'react';
import './ContextMenu.css';

const ContextMenu = ({ x, y, onClose, onEdit, onDelete, onCopy, onDetail }) => {
  const handleContentClick = (e) => {
    e.stopPropagation();
  };

  return (
    <div
      className="context-menu"
      style={{ position: 'fixed', top: y, left: x, zIndex: 10000 }}
      onClick={handleContentClick}
      onMouseLeave={onClose}
    >
      <div className="context-menu-item" onClick={onEdit}>
        ✏️ 编辑
      </div>
      <div className="context-menu-item" onClick={onDetail}>
        👁️ 查看详情
      </div>
      <div className="context-menu-item" onClick={onCopy}>
        📋 复制
      </div>
      <div className="context-menu-item delete" onClick={onDelete}>
        🗑️ 删除
      </div>
    </div>
  );
};

export default ContextMenu;
