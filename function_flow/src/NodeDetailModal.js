import React from 'react';
import './NodeDetailModal.css';

const NodeDetailModal = ({ node, onClose }) => {
  // Prevent clicks inside the modal from closing it
  const handleContentClick = (e) => {
    e.stopPropagation();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={handleContentClick}>
        <div className="modal-header">
          <h2>Details for Node: {node.data.label}</h2>
          <button className="close-button" onClick={onClose}>&times;</button>
        </div>
        <div className="modal-body">
          <pre>{JSON.stringify(node, null, 2)}</pre>
        </div>
      </div>
    </div>
  );
};

export default NodeDetailModal;
