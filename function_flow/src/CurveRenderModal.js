import React, { useEffect, useRef, useState } from 'react';
import ReactECharts from 'echarts-for-react';
import './CurveRenderModal.css';

const CurveRenderModal = ({ waveformData, onClose, nodeId }) => {
  const echartsRef = useRef(null);
  const [chartData, setChartData] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);

  // 解析并转换波形数据
  useEffect(() => {
    try {
      let data = [];
      let timeAxis = [];
      let valueAxis = [];

      if (waveformData) {
        // 处理多种数据格式
        if (typeof waveformData === 'string') {
          data = JSON.parse(waveformData);
        } else if (Array.isArray(waveformData)) {
          data = waveformData;
        } else if (typeof waveformData === 'object') {
          // 处理对象格式：{ time: {...}, value: {...} }
          if (waveformData.time && waveformData.value) {
            const timeObj = waveformData.time;
            const valueObj = waveformData.value;
            const keys = Object.keys(timeObj).sort((a, b) => parseInt(a) - parseInt(b));
            
            data = keys.map(key => ({
              time: timeObj[key],
              value: valueObj[key]
            }));
          } else if (waveformData.data) {
            data = waveformData.data;
          } else if (waveformData.result) {
            data = waveformData.result;
          } else {
            data = [waveformData];
          }
        }

        // 提取时间和数值
        if (Array.isArray(data) && data.length > 0) {
          timeAxis = data.map(item => 
            item.time !== undefined ? item.time.toFixed(3) : item.x || item.t || ''
          );
          valueAxis = data.map(item => 
            item.value !== undefined ? parseFloat(item.value) : item.y || 0
          );
        }
      }

      if (timeAxis.length === 0) {
        setErrorMessage('❌ 没有可用的波形数据。请检查输入信号。');
        setChartData(null);
        console.warn('波形数据解析失败:', waveformData);
        return;
      }

      setChartData({
        timeAxis,
        valueAxis,
        dataCount: timeAxis.length
      });
      setErrorMessage(null);
    } catch (e) {
      setErrorMessage(`❌ 数据解析失败: ${e.message}`);
      setChartData(null);
      console.error('数据解析错误:', e, waveformData);
    }
  }, [waveformData]);

  const handleContentClick = (e) => {
    e.stopPropagation();
  };

  // ECharts 配置
  const getChartOption = () => {
    if (!chartData || !chartData.timeAxis) {
      return {
        title: { text: '暂无数据' },
        xAxis: { type: 'category', data: [] },
        yAxis: { type: 'value' },
        series: []
      };
    }

    return {
      title: {
        text: `🌊 曲线渲染窗 (数据点: ${chartData.dataCount})`,
        left: 'center',
        textStyle: { fontSize: 14, fontWeight: 'bold' }
      },
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'cross' },
        formatter: (params) => {
          if (params.length === 0) return '';
          const param = params[0];
          return `<div style="padding: 8px;">
            <strong>时间:</strong> ${param.axisValue}<br/>
            <strong>振幅:</strong> ${param.value.toFixed(4)}
          </div>`;
        }
      },
      grid: {
        left: '10%',
        right: '10%',
        bottom: '15%',
        top: '15%',
        containLabel: true
      },
      xAxis: {
        type: 'category',
        data: chartData.timeAxis,
        name: '时间 (s)',
        boundaryGap: false,
        splitLine: { show: false },
        axisLabel: {
          interval: Math.max(0, Math.floor(chartData.timeAxis.length / 10) - 1),
          fontSize: 11
        }
      },
      yAxis: {
        type: 'value',
        name: '振幅',
        splitLine: { show: true, lineStyle: { type: 'dashed' } },
        axisLabel: { fontSize: 11 }
      },
      series: [
        {
          data: chartData.valueAxis,
          type: 'line',
          smooth: 'natural',
          name: '波形信号',
          lineStyle: {
            color: '#3b82f6',
            width: 2
          },
          areaStyle: {
            color: 'rgba(59, 130, 246, 0.15)'
          },
          itemStyle: {
            color: '#3b82f6',
            borderWidth: 0
          },
          symbol: 'none',
          sampling: 'lttb',
          animationDuration: 500
        }
      ]
    };
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content curve-render-modal" onClick={handleContentClick}>
        <div className="modal-header">
          <h2>🌊 曲线渲染图窗</h2>
          <button className="close-button" onClick={onClose}>&times;</button>
        </div>
        <div className="modal-body curve-render-body">
          {errorMessage ? (
            <div className="error-message">{errorMessage}</div>
          ) : chartData ? (
            <ReactECharts
              ref={echartsRef}
              option={getChartOption()}
              style={{ width: '100%', height: '100%' }}
              notMerge={true}
              lazyUpdate={false}
            />
          ) : (
            <div className="no-data-message">
              ⏳ 加载中或暂无数据...
            </div>
          )}
        </div>
        <div className="modal-footer curve-footer">
          <div className="data-info">
            {chartData && `📊 数据点数: ${chartData.dataCount} | 🔍 节点ID: ${nodeId}`}
          </div>
          <button className="btn-close" onClick={onClose}>关闭</button>
        </div>
      </div>
    </div>
  );
};

export default CurveRenderModal;
