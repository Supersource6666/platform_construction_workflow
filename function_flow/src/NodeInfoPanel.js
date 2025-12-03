import React from 'react';

const ParameterForm = ({ node, onNodeDataChange }) => {
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    onNodeDataChange(node.id, { [name]: value });
  };

  const renderFields = () => {
    switch (node.type) {
      case 'LoadNode':
        return (
          <div>
            <label>File:</label>
            <input
              type="text"
              name="file"
              defaultValue={node.data.file || ''}
              onChange={handleInputChange}
            />
          </div>
        );
      case 'FilterNode':
        return (
          <div>
            <label>Threshold:</label>
            <input
              type="number"
              name="threshold"
              defaultValue={node.data.threshold || 0}
              onChange={handleInputChange}
            />
          </div>
        );
      default:
        return <p>No parameters to edit for this node type.</p>;
    }
  };

  return (
    <div>
      <h4>Parameters for {node.data.label}</h4>
      {renderFields()}
    </div>
  );
};

export default ({ nodes, onNodeDataChange }) => {
  const selectedNode = nodes.find((node) => node.selected);

  return (
    <div className="node-info-panel">
      <h3>Properties</h3>
      {selectedNode ? (
        <ParameterForm node={selectedNode} onNodeDataChange={onNodeDataChange} />
      ) : (
        <p>Select a node to see its properties.</p>
      )}
    </div>
  );
};
