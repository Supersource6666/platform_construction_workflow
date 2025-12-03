import React, { useState } from 'react';
import CurveRenderModal from './CurveRenderModal';
import './NodeEditModal.css';

const NodeEditModal = ({ node, onClose, onSave }) => {
  const [nodeData, setNodeData] = useState(node.data);
  const [showCurveRender, setShowCurveRender] = useState(false);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setNodeData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setNodeData(prev => ({ ...prev, file: file.name }));
    }
  };

  const handleSave = () => {
    onSave(node.id, nodeData);
    onClose();
  };

  const handleContentClick = (e) => {
    e.stopPropagation();
  };

  // 辅助函数：检查是否是输出节点
  const isOutputNode = () => node.type === 'OutputNode';
  
  // 辅助函数：检查是否是波形可视化节点
  const isWaveformVisualization = () => 
    isOutputNode() && (
      node.data.label === '可视化波形' ||
      node.data.label === '原始处理后波形' ||
      node.data.label === '特征提取波形' ||
      node.data.label === '重构波形'
    );

  const renderEditFields = () => {
    console.log('编辑节点:', node.type, 'Label:', node.data.label);

    // 处理波形输出节点
    if (isWaveformVisualization()) {
      return (
        <div className="form-group">
          <label>波形数据 (JSON):</label>
          <div className="form-hint">
            💡 运行工作流后，波形数据将自动填充到此处。您也可以手动粘贴JSON格式的波形数据。
          </div>
          <textarea
            name="waveformData"
            value={nodeData.waveformData || ''}
            onChange={(e) => setNodeData(prev => ({ ...prev, waveformData: e.target.value }))}
            placeholder="粘贴波形数据或使用下方渲染窗查看"
            rows="6"
            style={{ width: '100%', padding: '8px', fontSize: '12px', fontFamily: 'monospace' }}
          />
          <button
            className="btn-curve-render"
            onClick={() => setShowCurveRender(true)}
            style={{ marginTop: '10px' }}
            title="打开ECharts曲线渲染窗显示波形"
            disabled={!nodeData.waveformData}
          >
            📊 打开曲线渲染图窗
          </button>
        </div>
      );
    }

    // 处理其他输出节点
    if (isOutputNode()) {
      return (
        <div className="form-group">
          <label>输出名称:</label>
          <input
            type="text"
            name="outputName"
            value={nodeData.outputName || ''}
            onChange={handleInputChange}
            placeholder="输入输出节点名称"
          />
          <label style={{ marginTop: '15px' }}>输出数据:</label>
          <textarea
            name="outputData"
            value={nodeData.outputData || ''}
            onChange={(e) => setNodeData(prev => ({ ...prev, outputData: e.target.value }))}
            placeholder="输出数据将显示在这里"
            rows="4"
            style={{ width: '100%', padding: '8px', fontSize: '12px', fontFamily: 'monospace', marginTop: '5px' }}
            readOnly
          />
        </div>
      );
    }

    // 处理输入波形节点
    if (node.type === 'WaveformNode') {
      return (
        <div className="form-group">
          <label>波形参数:</label>
          <div style={{ fontSize: '12px', color: '#666', padding: '8px', backgroundColor: '#f5f5f5', borderRadius: '4px' }}>
            <p><strong>标签:</strong> {node.data.label}</p>
            <p><strong>类型:</strong> 输入波形生成节点</p>
            <p style={{ marginBottom: 0 }}>💡 参数配置在右侧属性面板中。运行工作流后，波形将在连接的输出节点中显示。</p>
          </div>
        </div>
      );
    }

      // 处理文件导入节点（仅选择文件并记录路径/名称，不执行算法逻辑）
      if (node.type === 'FileImportNode') {
        return (
          <div className="form-group">
            <label>文件导入（仅选择 .txt）</label>
            <div style={{ marginBottom: 8 }}>
              <input type="file" accept=".txt,text/plain" onChange={(e) => {
                const f = e.target.files && e.target.files[0];
                if (f) setNodeData(prev => ({ ...prev, filePath: f.name }));
              }} />
            </div>
            <div style={{ fontSize: '12px', color: '#666' }}>
              <p style={{ margin: 0 }}><strong>已选文件:</strong> {nodeData.filePath || '未选择'}</p>
              <p style={{ margin: 0 }}>说明：浏览器出于安全原因不会返回本地绝对路径，系统将保存文件名以供后续处理。</p>
            </div>
          </div>
        );
      }

    // 处理算法节点
    if (node.type === 'AlgorithmNode') {
      return (
        <div className="form-group">
          <label>算法参数:</label>
          <div style={{ fontSize: '12px', color: '#666', padding: '8px', backgroundColor: '#f5f5f5', borderRadius: '4px' }}>
            <p><strong>标签:</strong> {node.data.label}</p>
            <p><strong>类型:</strong> 算法处理节点</p>
            <p style={{ marginBottom: 0 }}>💡 参数配置在右侧属性面板中。</p>
          </div>
        </div>
      );
    }

    // 默认处理
    return (
      <div className="form-group">
        <label>节点标签:</label>
        <input
          type="text"
          name="label"
          value={nodeData.label || ''}
          onChange={handleInputChange}
          placeholder="输入节点标签"
        />
      </div>
    );
  };

  return (
    <>
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content edit-modal" onClick={handleContentClick}>
          <div className="modal-header">
            <h2>编辑节点: {node.data.label}</h2>
            <button className="close-button" onClick={onClose}>&times;</button>
          </div>
          <div className="modal-body">
            {renderEditFields()}
          </div>
          <div className="modal-footer">
            <button className="btn-save" onClick={handleSave}>保存</button>
            <button className="btn-cancel" onClick={onClose}>取消</button>
          </div>
        </div>
      </div>
      {showCurveRender && (
        <CurveRenderModal
          waveformData={nodeData.waveformData}
          nodeId={node.id}
          onClose={() => setShowCurveRender(false)}
        />
      )}
    </>
  );
};

export default NodeEditModal;
