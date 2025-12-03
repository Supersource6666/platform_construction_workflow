import numpy as np
import pandas as pd
from scipy import signal

NODE_NAME = "离散小波变换（DWT）"

def execute(input_data, params):
    """
    Compute Discrete Wavelet Transform (DWT) of input signal.
    
    params:
        - wavelet: Wavelet type (default: 'db4')
        - level: Decomposition level (default: 3)
    """
    if input_data is None:
        raise ValueError("DWT requires input data")
    
    if isinstance(input_data, list) and len(input_data) > 0 and isinstance(input_data[0], dict):
        df = pd.DataFrame(input_data)
    else:
        df = input_data if isinstance(input_data, pd.DataFrame) else pd.DataFrame(input_data)
    
    wavelet = params.get("wavelet", "db4")
    level = int(params.get("level", 3))
    
    if 'value' not in df.columns:
        raise ValueError("Input data must contain 'value' column")
    
    values = df['value'].values
    
    try:
        import pywt
        # Perform DWT
        coeffs = pywt.wavedec(values, wavelet, level=level)
        
        print(f"[离散小波变换] Computed DWT with {wavelet} wavelet, level {level}")
        return {
            "status": "success",
            "wavelet": wavelet,
            "level": level,
            "coefficients_count": len(coeffs),
            "signal_length": len(values)
        }
    except ImportError:
        # Fallback if pywt not installed
        print(f"[离散小波变换] pywt not installed, using placeholder")
        return {
            "status": "error",
            "message": "Please install pywavelets: pip install pywavelets"
        }
