import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import './WaveformVisualizerModal.css';

const WaveformVisualizerModal = ({ waveformData, onClose }) => {
  // Parse the waveform data
  let chartData = [];
  let errorMessage = null;

  if (waveformData) {
    try {
      // If waveformData is a string (JSON), parse it
      if (typeof waveformData === 'string') {
        chartData = JSON.parse(waveformData);
      } else if (Array.isArray(waveformData)) {
        chartData = waveformData;
      } else if (typeof waveformData === 'object') {
        // Try to extract data from common object formats
        if (waveformData.data) {
          chartData = waveformData.data;
        } else if (waveformData.result) {
          chartData = waveformData.result;
        } else {
          chartData = [waveformData];
        }
      }
    } catch (e) {
      errorMessage = `Failed to parse waveform data: ${e.message}`;
      console.error(errorMessage);
    }
  }

  const handleContentClick = (e) => {
    e.stopPropagation();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content visualizer-modal" onClick={handleContentClick}>
        <div className="modal-header">
          <h2>波形可视化</h2>
          <button className="close-button" onClick={onClose}>&times;</button>
        </div>
        <div className="modal-body visualizer-body">
          {errorMessage ? (
            <div className="error-message">{errorMessage}</div>
          ) : chartData && chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#8884d8"
                  dot={false}
                  isAnimationActive={false}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="no-data-message">
              No waveform data available. Please provide valid signal data.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WaveformVisualizerModal;
