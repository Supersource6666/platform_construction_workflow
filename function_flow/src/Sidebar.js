import React, { useState } from 'react';

const toolboxData = [
  {
    category: '输入波形',
    nodes: [
      { type: 'sine', label: '正弦函数' },
      { type: 'cosine', label: '余弦函数' },
      { type: 'delta', label: '狄拉克函数（Delta 函数）' },
      { type: 'step', label: '阶跃函数（单位阶跃函数）' },
      { type: 'triangle', label: '三角波函数' },
      { type: 'square', label: '方波函数' },
      { type: 'sawtooth', label: '锯齿波函数' },
      { type: 'noise', label: '随机噪声波形' },
    ],
  },
  {
    category: '滤波算法',
    nodes: [
      { type: 'lp_lc', label: '低通滤波（LC 低通）' },
      { type: 'lp_fir', label: '低通滤波（FIR 低通）' },
      { type: 'lp_iir', label: '低通滤波（IIR 低通）' },
      { type: 'hp_rc', label: '高通滤波（RC 高通）' },
      { type: 'hp_fir', label: '高通滤波（FIR 高通）' },
      { type: 'hp_iir', label: '高通滤波（IIR 高通）' },
      { type: 'bp_series', label: '带通滤波（串联型）' },
      { type: 'bp_parallel', label: '带通滤波（并联型）' },
      { type: 'bp_digital', label: '带通滤波（数字带通）' },
      { type: 'bs_notch', label: '带阻滤波（陷波滤波）' },
      { type: 'bs_notch_filter', label: '带阻滤波（notch filter）' },
      { type: 'adaptive_lms', label: '自适应滤波（LMS 自适应）' },
      { type: 'adaptive_rls', label: '自适应滤波（RLS 自适应）' },
      { type: 'kf_linear', label: '卡尔曼滤波（线性 KF）' },
      { type: 'kf_ekf', label: '卡尔曼滤波（扩展 EKF）' },
      { type: 'kf_ukf', label: '卡尔曼滤波（无迹 UKF）' },
    ],
  },
  {
    category: '积分算法',
    nodes: [
      { type: 'nc_rect', label: '牛顿-科特斯公式（矩形法）' },
      { type: 'nc_trap', label: '牛顿-科特斯公式（梯形法）' },
      { type: 'nc_simp', label: '牛顿-科特斯公式（辛普森法）' },
      { type: 'comp_rect', label: '复合矩形法' },
      { type: 'comp_trap', label: '复合梯形法' },
      { type: 'comp_simp', label: '复合辛普森法' },
      { type: 'romberg', label: '龙贝格求积公式' },
      { type: 'gauss_legendre', label: '高斯-勒让德' },
      { type: 'gauss_chebyshev', label: '高斯-切比雪夫' },
      { type: 'gauss_laguerre', label: '高斯-拉盖尔' },
      { type: 'mc', label: '蒙特卡洛积分' },
      { type: 'rk', label: '龙格-库塔积分' },
      { type: 'improper_inf', label: '反常积分（无穷区间）' },
      { type: 'improper_singular', label: '反常积分（奇异积分）' },
    ],
  },
  {
    category: '微（差）分算法',
    nodes: [
      { type: 'spline_1', label: '三次样条求导（一阶样条导数）' },
      { type: 'spline_2', label: '三次样条求导（二阶样条导数）' },
      { type: 'midpoint_1', label: '中点方法（一阶中点导数）' },
      { type: 'midpoint_2', label: '中点方法（二阶中点导数）' },
      { type: 'fd_forward_1', label: '向前差分法（一阶）' },
      { type: 'fd_forward_n', label: '向前差分法（高阶）' },
      { type: 'fd_backward_1', label: '向后差分法（一阶）' },
      { type: 'fd_backward_n', label: '向后差分法（高阶）' },
      { type: 'fd_center_1', label: '中心差分法（一阶）' },
      { type: 'fd_center_2', label: '中心差分法（二阶）' },
      { type: 'numdiff_5pt', label: '数值微分（五点微分法）' },
      { type: 'numdiff_spline', label: '样条插值微分' },
    ],
  },
  {
    category: '频谱分析',
    nodes: [
      { type: 'ft_cft', label: '傅里叶变换（CFT）' },
      { type: 'ft_dft', label: '傅里叶变换（DFT）' },
      { type: 'fft', label: '快速傅里叶变换（FFT）' },
      { type: 'fft_radix2', label: '快速傅里叶变换（基2 FFT）' },
      { type: 'fft_radix4', label: '快速傅里叶变换（基4 FFT）' },
      { type: 'psd', label: '功率谱密度（PSD）' },
      { type: 'welch', label: 'Welch 法' },
      { type: 'periodogram', label: '周期图法' },
      { type: 'stft', label: '短时傅里叶变换（STFT）' },
      { type: 'window', label: '窗口函数选择' },
      { type: 'cwt', label: '连续小波变换（CWT）' },
      { type: 'dwt', label: '离散小波变换（DWT）' },
      { type: 'hht', label: '希尔伯特-黄变换（HHT）' },
      { type: 'emd', label: '经验模态分解（EMD）' },
      { type: 'spec_param', label: '频谱估计（参数化）' },
      { type: 'spec_nonparam', label: '频谱估计（非参数化）' },
    ],
  },
  {
    category: '输出波形',
    nodes: [
      { type: 'output_processed', label: '原始处理后波形' },
      { type: 'output_feature', label: '特征提取波形' },
      { type: 'output_reconstruct', label: '重构波形' },
      { type: 'output_visual', label: '可视化波形' },
      { type: 'output_export', label: '数据导出波形' },
    ],
  },
];


const Sidebar = ({ addNode }) => {
  const [collapsed, setCollapsed] = useState(() => toolboxData.map(() => false));
  const [menuPos, setMenuPos] = useState(null); // {x, y}

  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  const handleCollapse = (idx) => {
    setCollapsed((prev) => prev.map((c, i) => (i === idx ? !c : c)));
  };

  // 右键一级目录，弹出菜单
  const handleCategoryContextMenu = (e) => {
    e.preventDefault();
    setMenuPos({ x: e.clientX, y: e.clientY });
  };
  const handleCollapseAll = () => {
    setCollapsed(toolboxData.map(() => true));
    setMenuPos(null);
  };
  const handleCloseMenu = () => setMenuPos(null);

  // 新增：点击节点添加到画布
  const handleClick = (node) => {
    if (addNode) addNode(node.type, node.label);
  };

  return (
    <div className="toolbox">
      <div className="description"><b>工具箱</b></div>
      {toolboxData.map((cat, idx) => (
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
              {cat.nodes.map((node) => (
                <div
                  key={node.type}
                  className="dndnode"
                  draggable
                  onDragStart={(event) => onDragStart(event, node.type)}
                  onClick={() => handleClick(node)}
                  title="点击添加到画布"
                >
                  {node.label}
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
      {/* 右键菜单 */}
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
