/**
 * 算法配置映射
 * 将前端工具箱节点与后端FastAPI算法关联
 */

export const algorithmConfig = {
  // 输入波形 - 与 fastapi_flow/algorithms/waveforms/ 对应
  '正弦函数': {
    type: 'WaveformNode',
    nodeName: '正弦函数',
    category: '输入波形',
    params: [
      { name: 'amplitude', label: '振幅', type: 'number', default: 1.0 },
      { name: 'frequency', label: '频率 (Hz)', type: 'number', default: 1.0 },
      { name: 'duration', label: '时长 (秒)', type: 'number', default: 1.0 },
      { name: 'sample_rate', label: '采样率 (Hz)', type: 'number', default: 100 }
    ]
  },
  '余弦函数': {
    type: 'WaveformNode',
    nodeName: '余弦函数',
    category: '输入波形',
    params: [
      { name: 'amplitude', label: '振幅', type: 'number', default: 1.0 },
      { name: 'frequency', label: '频率 (Hz)', type: 'number', default: 1.0 },
      { name: 'duration', label: '时长 (秒)', type: 'number', default: 1.0 },
      { name: 'sample_rate', label: '采样率 (Hz)', type: 'number', default: 100 }
    ]
  },
  '狄拉克函数（Delta 函数）': {
    type: 'WaveformNode',
    nodeName: '狄拉克函数（Delta 函数）',
    category: '输入波形',
    params: [
      { name: 'amplitude', label: '振幅', type: 'number', default: 1.0 },
      { name: 'position', label: '脉冲位置 (比例)', type: 'number', default: 0.5 },
      { name: 'duration', label: '时长 (秒)', type: 'number', default: 1.0 },
      { name: 'sample_rate', label: '采样率 (Hz)', type: 'number', default: 100 }
    ]
  },
  '阶跃函数（单位阶跃函数）': {
    type: 'WaveformNode',
    nodeName: '阶跃函数（单位阶跃函数）',
    category: '输入波形',
    params: [
      { name: 'amplitude', label: '振幅', type: 'number', default: 1.0 },
      { name: 'step_time', label: '阶跃时刻 (比例)', type: 'number', default: 0.5 },
      { name: 'duration', label: '时长 (秒)', type: 'number', default: 1.0 },
      { name: 'sample_rate', label: '采样率 (Hz)', type: 'number', default: 100 }
    ]
  },
  '三角波函数': {
    type: 'WaveformNode',
    nodeName: '三角波函数',
    category: '输入波形',
    params: [
      { name: 'amplitude', label: '振幅', type: 'number', default: 1.0 },
      { name: 'frequency', label: '频率 (Hz)', type: 'number', default: 1.0 },
      { name: 'duration', label: '时长 (秒)', type: 'number', default: 1.0 },
      { name: 'sample_rate', label: '采样率 (Hz)', type: 'number', default: 100 }
    ]
  },
  '方波函数': {
    type: 'WaveformNode',
    nodeName: '方波函数',
    category: '输入波形',
    params: [
      { name: 'amplitude', label: '振幅', type: 'number', default: 1.0 },
      { name: 'frequency', label: '频率 (Hz)', type: 'number', default: 1.0 },
      { name: 'duration', label: '时长 (秒)', type: 'number', default: 1.0 },
      { name: 'sample_rate', label: '采样率 (Hz)', type: 'number', default: 100 },
      { name: 'duty_cycle', label: '占空比', type: 'number', default: 0.5 }
    ]
  },
  '锯齿波函数': {
    type: 'WaveformNode',
    nodeName: '锯齿波函数',
    category: '输入波形',
    params: [
      { name: 'amplitude', label: '振幅', type: 'number', default: 1.0 },
      { name: 'frequency', label: '频率 (Hz)', type: 'number', default: 1.0 },
      { name: 'duration', label: '时长 (秒)', type: 'number', default: 1.0 },
      { name: 'sample_rate', label: '采样率 (Hz)', type: 'number', default: 100 }
    ]
  },
  '随机噪声波形': {
    type: 'WaveformNode',
    nodeName: '随机噪声波形',
    category: '输入波形',
    params: [
      { name: 'amplitude', label: '幅度', type: 'number', default: 1.0 },
      { name: 'duration', label: '时长 (秒)', type: 'number', default: 1.0 },
      { name: 'sample_rate', label: '采样率 (Hz)', type: 'number', default: 100 },
      { name: 'seed', label: '随机种子', type: 'number', default: null }
    ]
  },
  '文件导入': {
    type: 'FileImportNode',
    nodeName: '文件导入',
    category: '输入波形',
    params: [
      { name: 'accept', label: '接受文件类型', type: 'text', default: '.txt' }
    ]
  },

  // 滤波算法 - 与 fastapi_flow/algorithms/filters/ 对应
  '低通滤波（LC 低通）': {
    type: 'AlgorithmNode',
    nodeName: '低通滤波（FIR 低通）',
    category: '滤波算法',
    params: [
      { name: 'cutoff_frequency', label: '截止频率', type: 'number', default: 0.5 },
      { name: 'order', label: '滤波阶数', type: 'number', default: 51 }
    ]
  },
  '低通滤波（FIR 低通）': {
    type: 'AlgorithmNode',
    nodeName: '低通滤波（FIR 低通）',
    category: '滤波算法',
    params: [
      { name: 'cutoff_frequency', label: '截止频率', type: 'number', default: 0.5 },
      { name: 'order', label: '滤波阶数', type: 'number', default: 51 }
    ]
  },
  '低通滤波（IIR 低通）': {
    type: 'AlgorithmNode',
    nodeName: '低通滤波（FIR 低通）',
    category: '滤波算法',
    params: [
      { name: 'cutoff_frequency', label: '截止频率', type: 'number', default: 0.5 },
      { name: 'order', label: '滤波阶数', type: 'number', default: 51 }
    ]
  },
  '高通滤波（RC 高通）': {
    type: 'AlgorithmNode',
    nodeName: '高通滤波（FIR 高通）',
    category: '滤波算法',
    params: [
      { name: 'cutoff_frequency', label: '截止频率', type: 'number', default: 0.5 },
      { name: 'order', label: '滤波阶数', type: 'number', default: 51 }
    ]
  },
  '高通滤波（FIR 高通）': {
    type: 'AlgorithmNode',
    nodeName: '高通滤波（FIR 高通）',
    category: '滤波算法',
    params: [
      { name: 'cutoff_frequency', label: '截止频率', type: 'number', default: 0.5 },
      { name: 'order', label: '滤波阶数', type: 'number', default: 51 }
    ]
  },
  '高通滤波（IIR 高通）': {
    type: 'AlgorithmNode',
    nodeName: '高通滤波（FIR 高通）',
    category: '滤波算法',
    params: [
      { name: 'cutoff_frequency', label: '截止频率', type: 'number', default: 0.5 },
      { name: 'order', label: '滤波阶数', type: 'number', default: 51 }
    ]
  },
  '带通滤波（串联型）': {
    type: 'AlgorithmNode',
    nodeName: '带通滤波（数字带通）',
    category: '滤波算法',
    params: [
      { name: 'low_cutoff', label: '低截止频率', type: 'number', default: 0.2 },
      { name: 'high_cutoff', label: '高截止频率', type: 'number', default: 0.5 },
      { name: 'order', label: '滤波阶数', type: 'number', default: 51 }
    ]
  },
  '带通滤波（并联型）': {
    type: 'AlgorithmNode',
    nodeName: '带通滤波（数字带通）',
    category: '滤波算法',
    params: [
      { name: 'low_cutoff', label: '低截止频率', type: 'number', default: 0.2 },
      { name: 'high_cutoff', label: '高截止频率', type: 'number', default: 0.5 },
      { name: 'order', label: '滤波阶数', type: 'number', default: 51 }
    ]
  },
  '带通滤波（数字带通）': {
    type: 'AlgorithmNode',
    nodeName: '带通滤波（数字带通）',
    category: '滤波算法',
    params: [
      { name: 'low_cutoff', label: '低截止频率', type: 'number', default: 0.2 },
      { name: 'high_cutoff', label: '高截止频率', type: 'number', default: 0.5 },
      { name: 'order', label: '滤波阶数', type: 'number', default: 51 }
    ]
  },
  '带阻滤波（陷波滤波）': {
    type: 'AlgorithmNode',
    nodeName: '带阻滤波（notch filter）',
    category: '滤波算法',
    params: [
      { name: 'low_cutoff', label: '低截止频率', type: 'number', default: 0.4 },
      { name: 'high_cutoff', label: '高截止频率', type: 'number', default: 0.6 },
      { name: 'order', label: '滤波阶数', type: 'number', default: 51 }
    ]
  },
  '带阻滤波（notch filter）': {
    type: 'AlgorithmNode',
    nodeName: '带阻滤波（notch filter）',
    category: '滤波算法',
    params: [
      { name: 'low_cutoff', label: '低截止频率', type: 'number', default: 0.4 },
      { name: 'high_cutoff', label: '高截止频率', type: 'number', default: 0.6 },
      { name: 'order', label: '滤波阶数', type: 'number', default: 51 }
    ]
  },
  '自适应滤波（LMS 自适应）': {
    type: 'AlgorithmNode',
    nodeName: '自适应滤波（LMS 自适应）',
    category: '滤波算法',
    params: [
      { name: 'filter_order', label: '滤波器阶数', type: 'number', default: 10 },
      { name: 'step_size', label: '步长', type: 'number', default: 0.01 }
    ]
  },
  '自适应滤波（RLS 自适应）': {
    type: 'AlgorithmNode',
    nodeName: '自适应滤波（LMS 自适应）',
    category: '滤波算法',
    params: [
      { name: 'filter_order', label: '滤波器阶数', type: 'number', default: 10 },
      { name: 'step_size', label: '步长', type: 'number', default: 0.01 }
    ]
  },
  '卡尔曼滤波（线性 KF）': {
    type: 'AlgorithmNode',
    nodeName: '卡尔曼滤波（线性 KF）',
    category: '滤波算法',
    params: [
      { name: 'process_variance', label: '过程噪声方差', type: 'number', default: 0.001 },
      { name: 'measurement_variance', label: '测量噪声方差', type: 'number', default: 0.1 }
    ]
  },
  '卡尔曼滤波（扩展 EKF）': {
    type: 'AlgorithmNode',
    nodeName: '卡尔曼滤波（线性 KF）',
    category: '滤波算法',
    params: [
      { name: 'process_variance', label: '过程噪声方差', type: 'number', default: 0.001 },
      { name: 'measurement_variance', label: '测量噪声方差', type: 'number', default: 0.1 }
    ]
  },
  '卡尔曼滤波（无迹 UKF）': {
    type: 'AlgorithmNode',
    nodeName: '卡尔曼滤波（线性 KF）',
    category: '滤波算法',
    params: [
      { name: 'process_variance', label: '过程噪声方差', type: 'number', default: 0.001 },
      { name: 'measurement_variance', label: '测量噪声方差', type: 'number', default: 0.1 }
    ]
  },

  // 积分算法 - 与 fastapi_flow/algorithms/calculus/ 对应
  '牛顿-科特斯公式（矩形法）': {
    type: 'AlgorithmNode',
    nodeName: '数值积分（梯形法）',
    category: '积分算法',
    params: [
      { name: 'method', label: '方法', type: 'select', options: ['trapezoidal', 'simpson'], default: 'trapezoidal' }
    ]
  },
  '牛顿-科特斯公式（梯形法）': {
    type: 'AlgorithmNode',
    nodeName: '数值积分（梯形法）',
    category: '积分算法',
    params: [
      { name: 'method', label: '方法', type: 'select', options: ['trapezoidal', 'simpson'], default: 'trapezoidal' }
    ]
  },
  '牛顿-科特斯公式（辛普森法）': {
    type: 'AlgorithmNode',
    nodeName: '数值积分（梯形法）',
    category: '积分算法',
    params: [
      { name: 'method', label: '方法', type: 'select', options: ['trapezoidal', 'simpson'], default: 'simpson' }
    ]
  },
  '复合矩形法': {
    type: 'AlgorithmNode',
    nodeName: '数值积分（梯形法）',
    category: '积分算法',
    params: [
      { name: 'method', label: '方法', type: 'select', options: ['trapezoidal', 'simpson'], default: 'trapezoidal' }
    ]
  },
  '复合梯形法': {
    type: 'AlgorithmNode',
    nodeName: '数值积分（梯形法）',
    category: '积分算法',
    params: [
      { name: 'method', label: '方法', type: 'select', options: ['trapezoidal', 'simpson'], default: 'trapezoidal' }
    ]
  },
  '复合辛普森法': {
    type: 'AlgorithmNode',
    nodeName: '数值积分（梯形法）',
    category: '积分算法',
    params: [
      { name: 'method', label: '方法', type: 'select', options: ['trapezoidal', 'simpson'], default: 'simpson' }
    ]
  },
  '龙贝格求积公式': {
    type: 'AlgorithmNode',
    nodeName: '龙贝格求积公式',
    category: '积分算法',
    params: [
      { name: 'levels', label: '细分级数', type: 'number', default: 4 }
    ]
  },
  '高斯-勒让德': {
    type: 'AlgorithmNode',
    nodeName: '数值积分（梯形法）',
    category: '积分算法',
    params: [
      { name: 'method', label: '方法', type: 'select', options: ['trapezoidal', 'simpson'], default: 'trapezoidal' }
    ]
  },
  '高斯-切比雪夫': {
    type: 'AlgorithmNode',
    nodeName: '数值积分（梯形法）',
    category: '积分算法',
    params: [
      { name: 'method', label: '方法', type: 'select', options: ['trapezoidal', 'simpson'], default: 'trapezoidal' }
    ]
  },
  '高斯-拉盖尔': {
    type: 'AlgorithmNode',
    nodeName: '数值积分（梯形法）',
    category: '积分算法',
    params: [
      { name: 'method', label: '方法', type: 'select', options: ['trapezoidal', 'simpson'], default: 'trapezoidal' }
    ]
  },
  '蒙特卡洛积分': {
    type: 'AlgorithmNode',
    nodeName: '数值积分（梯形法）',
    category: '积分算法',
    params: [
      { name: 'method', label: '方法', type: 'select', options: ['trapezoidal', 'simpson'], default: 'trapezoidal' }
    ]
  },
  '龙格-库塔积分': {
    type: 'AlgorithmNode',
    nodeName: '数值积分（梯形法）',
    category: '积分算法',
    params: [
      { name: 'method', label: '方法', type: 'select', options: ['trapezoidal', 'simpson'], default: 'trapezoidal' }
    ]
  },
  '反常积分（无穷区间）': {
    type: 'AlgorithmNode',
    nodeName: '数值积分（梯形法）',
    category: '积分算法',
    params: [
      { name: 'method', label: '方法', type: 'select', options: ['trapezoidal', 'simpson'], default: 'trapezoidal' }
    ]
  },
  '反常积分（奇异积分）': {
    type: 'AlgorithmNode',
    nodeName: '数值积分（梯形法）',
    category: '积分算法',
    params: [
      { name: 'method', label: '方法', type: 'select', options: ['trapezoidal', 'simpson'], default: 'trapezoidal' }
    ]
  },

  // 微（差）分算法 - 与 fastapi_flow/algorithms/calculus/ 对应
  '三次样条求导（一阶样条导数）': {
    type: 'AlgorithmNode',
    nodeName: '数值微分（中心差分法）',
    category: '微（差）分算法',
    params: [
      { name: 'method', label: '方法', type: 'select', options: ['central', 'forward', 'backward'], default: 'central' }
    ]
  },
  '三次样条求导（二阶样条导数）': {
    type: 'AlgorithmNode',
    nodeName: '数值微分（中心差分法）',
    category: '微（差）分算法',
    params: [
      { name: 'method', label: '方法', type: 'select', options: ['central', 'forward', 'backward'], default: 'central' }
    ]
  },
  '中点方法（一阶中点导数）': {
    type: 'AlgorithmNode',
    nodeName: '数值微分（中心差分法）',
    category: '微（差）分算法',
    params: [
      { name: 'method', label: '方法', type: 'select', options: ['central', 'forward', 'backward'], default: 'central' }
    ]
  },
  '中点方法（二阶中点导数）': {
    type: 'AlgorithmNode',
    nodeName: '数值微分（中心差分法）',
    category: '微（差）分算法',
    params: [
      { name: 'method', label: '方法', type: 'select', options: ['central', 'forward', 'backward'], default: 'central' }
    ]
  },
  '向前差分法（一阶）': {
    type: 'AlgorithmNode',
    nodeName: '数值微分（中心差分法）',
    category: '微（差）分算法',
    params: [
      { name: 'method', label: '方法', type: 'select', options: ['central', 'forward', 'backward'], default: 'forward' }
    ]
  },
  '向前差分法（高阶）': {
    type: 'AlgorithmNode',
    nodeName: '数值微分（中心差分法）',
    category: '微（差）分算法',
    params: [
      { name: 'method', label: '方法', type: 'select', options: ['central', 'forward', 'backward'], default: 'forward' }
    ]
  },
  '向后差分法（一阶）': {
    type: 'AlgorithmNode',
    nodeName: '数值微分（中心差分法）',
    category: '微（差）分算法',
    params: [
      { name: 'method', label: '方法', type: 'select', options: ['central', 'forward', 'backward'], default: 'backward' }
    ]
  },
  '向后差分法（高阶）': {
    type: 'AlgorithmNode',
    nodeName: '数值微分（中心差分法）',
    category: '微（差）分算法',
    params: [
      { name: 'method', label: '方法', type: 'select', options: ['central', 'forward', 'backward'], default: 'backward' }
    ]
  },
  '中心差分法（一阶）': {
    type: 'AlgorithmNode',
    nodeName: '数值微分（中心差分法）',
    category: '微（差）分算法',
    params: [
      { name: 'method', label: '方法', type: 'select', options: ['central', 'forward', 'backward'], default: 'central' }
    ]
  },
  '中心差分法（二阶）': {
    type: 'AlgorithmNode',
    nodeName: '数值微分（中心差分法）',
    category: '微（差）分算法',
    params: [
      { name: 'method', label: '方法', type: 'select', options: ['central', 'forward', 'backward'], default: 'central' }
    ]
  },
  '数值微分（五点微分法）': {
    type: 'AlgorithmNode',
    nodeName: '数值微分（中心差分法）',
    category: '微（差）分算法',
    params: [
      { name: 'method', label: '方法', type: 'select', options: ['central', 'forward', 'backward'], default: 'central' }
    ]
  },
  '样条插值微分': {
    type: 'AlgorithmNode',
    nodeName: '数值微分（中心差分法）',
    category: '微（差）分算法',
    params: [
      { name: 'method', label: '方法', type: 'select', options: ['central', 'forward', 'backward'], default: 'central' }
    ]
  },

  // 频谱分析 - 与 fastapi_flow/algorithms/spectral/ 对应
  '傅里叶变换（CFT）': {
    type: 'AlgorithmNode',
    nodeName: '快速傅里叶变换（FFT）',
    category: '频谱分析',
    params: [
      { name: 'sample_rate', label: '采样率 (Hz)', type: 'number', default: 100 }
    ]
  },
  '傅里叶变换（DFT）': {
    type: 'AlgorithmNode',
    nodeName: '快速傅里叶变换（FFT）',
    category: '频谱分析',
    params: [
      { name: 'sample_rate', label: '采样率 (Hz)', type: 'number', default: 100 }
    ]
  },
  '快速傅里叶变换（FFT）': {
    type: 'AlgorithmNode',
    nodeName: '快速傅里叶变换（FFT）',
    category: '频谱分析',
    params: [
      { name: 'sample_rate', label: '采样率 (Hz)', type: 'number', default: 100 }
    ]
  },
  '快速傅里叶变换（基2 FFT）': {
    type: 'AlgorithmNode',
    nodeName: '快速傅里叶变换（FFT）',
    category: '频谱分析',
    params: [
      { name: 'sample_rate', label: '采样率 (Hz)', type: 'number', default: 100 }
    ]
  },
  '快速傅里叶变换（基4 FFT）': {
    type: 'AlgorithmNode',
    nodeName: '快速傅里叶变换（FFT）',
    category: '频谱分析',
    params: [
      { name: 'sample_rate', label: '采样率 (Hz)', type: 'number', default: 100 }
    ]
  },
  '功率谱密度（PSD）': {
    type: 'AlgorithmNode',
    nodeName: '功率谱密度（PSD）',
    category: '频谱分析',
    params: [
      { name: 'sample_rate', label: '采样率 (Hz)', type: 'number', default: 100 },
      { name: 'nperseg', label: '段长度', type: 'number', default: 256 }
    ]
  },
  'Welch 法': {
    type: 'AlgorithmNode',
    nodeName: '功率谱密度（PSD）',
    category: '频谱分析',
    params: [
      { name: 'sample_rate', label: '采样率 (Hz)', type: 'number', default: 100 },
      { name: 'nperseg', label: '段长度', type: 'number', default: 256 }
    ]
  },
  '周期图法': {
    type: 'AlgorithmNode',
    nodeName: '功率谱密度（PSD）',
    category: '频谱分析',
    params: [
      { name: 'sample_rate', label: '采样率 (Hz)', type: 'number', default: 100 },
      { name: 'nperseg', label: '段长度', type: 'number', default: 256 }
    ]
  },
  '短时傅里叶变换（STFT）': {
    type: 'AlgorithmNode',
    nodeName: '短时傅里叶变换（STFT）',
    category: '频谱分析',
    params: [
      { name: 'nperseg', label: '段长度', type: 'number', default: 64 },
      { name: 'noverlap', label: '重叠点数', type: 'number', default: 32 }
    ]
  },
  '窗口函数选择': {
    type: 'AlgorithmNode',
    nodeName: '短时傅里叶变换（STFT）',
    category: '频谱分析',
    params: [
      { name: 'nperseg', label: '段长度', type: 'number', default: 64 },
      { name: 'noverlap', label: '重叠点数', type: 'number', default: 32 }
    ]
  },
  '连续小波变换（CWT）': {
    type: 'AlgorithmNode',
    nodeName: '离散小波变换（DWT）',
    category: '频谱分析',
    params: [
      { name: 'wavelet', label: '小波类型', type: 'text', default: 'db4' },
      { name: 'level', label: '分解级数', type: 'number', default: 3 }
    ]
  },
  '离散小波变换（DWT）': {
    type: 'AlgorithmNode',
    nodeName: '离散小波变换（DWT）',
    category: '频谱分析',
    params: [
      { name: 'wavelet', label: '小波类型', type: 'text', default: 'db4' },
      { name: 'level', label: '分解级数', type: 'number', default: 3 }
    ]
  },
  '希尔伯特-黄变换（HHT）': {
    type: 'AlgorithmNode',
    nodeName: '离散小波变换（DWT）',
    category: '频谱分析',
    params: [
      { name: 'wavelet', label: '小波类型', type: 'text', default: 'db4' },
      { name: 'level', label: '分解级数', type: 'number', default: 3 }
    ]
  },
  '经验模态分解（EMD）': {
    type: 'AlgorithmNode',
    nodeName: '离散小波变换（DWT）',
    category: '频谱分析',
    params: [
      { name: 'wavelet', label: '小波类型', type: 'text', default: 'db4' },
      { name: 'level', label: '分解级数', type: 'number', default: 3 }
    ]
  },
  '频谱估计（参数化）': {
    type: 'AlgorithmNode',
    nodeName: '快速傅里叶变换（FFT）',
    category: '频谱分析',
    params: [
      { name: 'sample_rate', label: '采样率 (Hz)', type: 'number', default: 100 }
    ]
  },
  '频谱估计（非参数化）': {
    type: 'AlgorithmNode',
    nodeName: '快速傅里叶变换（FFT）',
    category: '频谱分析',
    params: [
      { name: 'sample_rate', label: '采样率 (Hz)', type: 'number', default: 100 }
    ]
  },

  // 输出波形 - 仅前端显示，不需要后端处理
  '原始处理后波形': {
    type: 'OutputNode',
    nodeName: '原始处理后波形',
    category: '输出波形',
    isOutput: true,
    params: []
  },
  '特征提取波形': {
    type: 'OutputNode',
    nodeName: '特征提取波形',
    category: '输出波形',
    isOutput: true,
    params: []
  },
  '重构波形': {
    type: 'OutputNode',
    nodeName: '重构波形',
    category: '输出波形',
    isOutput: true,
    params: []
  },
  '可视化波形': {
    type: 'OutputNode',
    nodeName: '可视化波形',
    category: '输出波形',
    isOutput: true,
    params: []
  },
  '数据导出波形': {
    type: 'OutputNode',
    nodeName: '数据导出波形',
    category: '输出波形',
    isOutput: true,
    params: []
  }
};

/**
 * 获取算法配置
 */
export const getAlgorithmConfig = (label) => {
  return algorithmConfig[label] || null;
};

/**
 * 获取正确的节点类型
 */
export const getCorrectNodeType = (label) => {
  const config = algorithmConfig[label];
  return config ? config.type : 'default';
};

/**
 * 检查是否是输出节点
 */
export const isOutputNode = (label) => {
  const config = algorithmConfig[label];
  return config && config.isOutput === true;
};
