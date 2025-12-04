import React, { useState } from 'react';
import { getCorrectNodeType } from './algorithmConfig';

const toolboxData = [
  {
    category: '输入波形',
    nodes: [
      { label: '正弦函数' },
      { label: '余弦函数' },
      { label: '狄拉克函数（Delta 函数）' },
      { label: '阶跃函数（单位阶跃函数）' },
      { label: '三角波函数' },
      { label: '方波函数' },
      { label: '锯齿波函数' },
      { label: '随机噪声波形' },
      { label: '文件导入' },
    ],
  },
  {
    category: '滤波算法',
    nodes: [
      { label: '低通滤波（LC 低通）' },
      { label: '低通滤波（FIR 低通）' },
      { label: '低通滤波（IIR 低通）' },
      { label: '高通滤波（RC 高通）' },
      { label: '高通滤波（FIR 高通）' },
      { label: '高通滤波（IIR 高通）' },
      { label: '带通滤波（串联型）' },
      { label: '带通滤波（并联型）' },
      { label: '带通滤波（数字带通）' },
      { label: '带阻滤波（陷波滤波）' },
      { label: '带阻滤波（notch filter）' },
      { label: '自适应滤波（LMS 自适应）' },
      { label: '自适应滤波（RLS 自适应）' },
      { label: '卡尔曼滤波（线性 KF）' },
      { label: '卡尔曼滤波（扩展 EKF）' },
      { label: '卡尔曼滤波（无迹 UKF）' },
    ],
  },
  {
    category: '积分算法',
    nodes: [
      { label: '牛顿-科特斯公式（矩形法）' },
      { label: '牛顿-科特斯公式（梯形法）' },
      { label: '牛顿-科特斯公式（辛普森法）' },
      { label: '复合矩形法' },
      { label: '复合梯形法' },
      { label: '复合辛普森法' },
      { label: '龙贝格求积公式' },
      { label: '高斯-勒让德' },
      { label: '高斯-切比雪夫' },
      { label: '高斯-拉盖尔' },
      { label: '蒙特卡洛积分' },
      { label: '龙格-库塔积分' },
      { label: '反常积分（无穷区间）' },
      { label: '反常积分（奇异积分）' },
    ],
  },
  {
    category: '微（差）分算法',
    nodes: [
      { label: '三次样条求导（一阶样条导数）' },
      { label: '三次样条求导（二阶样条导数）' },
      { label: '中点方法（一阶中点导数）' },
      { label: '中点方法（二阶中点导数）' },
      { label: '向前差分法（一阶）' },
      { label: '向前差分法（高阶）' },
      { label: '向后差分法（一阶）' },
      { label: '向后差分法（高阶）' },
      { label: '中心差分法（一阶）' },
      { label: '中心差分法（二阶）' },
      { label: '数值微分（五点微分法）' },
      { label: '样条插值微分' },
    ],
  },
  {
    category: '频谱分析',
    nodes: [
      { label: '傅里叶变换（CFT）' },
      { label: '傅里叶变换（DFT）' },
      { label: '快速傅里叶变换（FFT）' },
      { label: '快速傅里叶变换（基2 FFT）' },
      { label: '快速傅里叶变换（基4 FFT）' },
      { label: '功率谱密度（PSD）' },
      { label: 'Welch 法' },
      { label: '周期图法' },
      { label: '短时傅里叶变换（STFT）' },
      { label: '窗口函数选择' },
      { label: '连续小波变换（CWT）' },
      { label: '离散小波变换（DWT）' },
      { label: '希尔伯特-黄变换（HHT）' },
      { label: '经验模态分解（EMD）' },
      { label: '频谱估计（参数化）' },
      { label: '频谱估计（非参数化）' },
    ]
  },
  {
    category: '输出波形',
    nodes: [
      { label: '原始处理后波形' },
      { label: '特征提取波形' },
      { label: '重构波形' },
      { label: '可视化波形' },
      { label: '数据导出波形' },
    ],
  },
  {
    category: '机器视觉识别',
    nodes: [
      { label: '5.1加载图片' },
      { label: '5.2图像识别文字' },
      { label: '5.3图像识别连线' },
      { label: '5.4存储文件' },
    ],
  },
];

const Sidebar = ({ addNode }) => {
  const [collapsed, setCollapsed] = useState(() => toolboxData.map(() => false));
  const [menuPos, setMenuPos] = useState(null);
  const [query, setQuery] = useState('');

  const onDragStart = (event, nodeLabel) => {
    // 根据标签获取正确的节点类型
    const nodeType = getCorrectNodeType(nodeLabel);
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.setData('application/reactflow-label', nodeLabel);
    event.dataTransfer.effectAllowed = 'move';
  };

  const handleCollapse = (idx) => {
    setCollapsed((prev) => prev.map((c, i) => (i === idx ? !c : c)));
  };

  const handleCategoryContextMenu = (e) => {
    e.preventDefault();
    setMenuPos({ x: e.clientX, y: e.clientY });
  };

  const handleCollapseAll = () => {
    setCollapsed(toolboxData.map(() => true));
    setMenuPos(null);
  };

  const handleCloseMenu = () => setMenuPos(null);

  const handleClick = (nodeLabel) => {
    const nodeType = getCorrectNodeType(nodeLabel);
    if (addNode) addNode(nodeType, nodeLabel);
  };

  // 过滤逻辑（对二级节点 label 搜索，大小写不敏感）
  const q = query.trim().toLowerCase();

  return (
    <div className="toolbox">
      <div className="description"><b>工具箱</b></div>

      <div className="toolbox-search">
        <input
          type="text"
          placeholder="搜索节点..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {query && (
          <button className="toolbox-search-clear" onClick={() => setQuery('')} title="清除">×</button>
        )}
      </div>

      {toolboxData.map((cat, idx) => {
        const filtered = q ? cat.nodes.filter((n) => n.label.toLowerCase().includes(q)) : cat.nodes;
        if (filtered.length === 0) return null;

        return (
          <div key={cat.category} className="toolbox-category">
            <div
              className="toolbox-category-title collapsible"
              onClick={() => handleCollapse(idx)}
              onContextMenu={handleCategoryContextMenu}
              title="点击展开/收起，右键更多"
            >
              <span className="collapse-arrow">{collapsed[idx] ? '▶' : '▼'}</span> {cat.category}
            </div>
            {!collapsed[idx] && (
              <div className="toolbox-nodes">
                {filtered.map((node) => (
                  <div
                    key={node.label}
                    className="dndnode"
                    draggable
                    onDragStart={(event) => onDragStart(event, node.label)}
                    onClick={() => handleClick(node.label)}
                    title="点击添加到画布 | 拖拽添加"
                  >
                    {node.label}
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}

      {menuPos && (
        <div
          className="toolbox-context-menu"
          style={{ position: 'fixed', top: menuPos.y, left: menuPos.x, zIndex: 9999, background: '#fff', border: '1px solid #ccc', borderRadius: 4, boxShadow: '0 2px 8px rgba(0,0,0,0.15)' }}
          onMouseLeave={handleCloseMenu}
        >
          <div
            className="toolbox-context-menu-item"
            style={{ padding: '6px 16px', cursor: 'pointer', fontSize: 13 }}
            onClick={handleCollapseAll}
          >
            折叠所有二级
          </div>
        </div>
      )}
    </div>
  );
};

export default Sidebar;
