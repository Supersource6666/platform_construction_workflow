import numpy as np
import pandas as pd
from scipy import signal

NODE_NAME = "短时傅里叶变换（STFT）"

def execute(input_data, params):
    """
    Compute Short-Time Fourier Transform (STFT) of input signal.
    
    params:
        - nperseg: Length of each segment (default: 64)
        - noverlap: Number of points to overlap (default: 32)
    """
    if input_data is None:
        raise ValueError("STFT requires input data")
    
    if isinstance(input_data, list) and len(input_data) > 0 and isinstance(input_data[0], dict):
        df = pd.DataFrame(input_data)
    else:
        df = input_data if isinstance(input_data, pd.DataFrame) else pd.DataFrame(input_data)
    
    nperseg = int(params.get("nperseg", 64))
    noverlap = int(params.get("noverlap", 32))
    
    if 'value' not in df.columns:
        raise ValueError("Input data must contain 'value' column")
    
    values = df['value'].values
    
    # Compute STFT
    f, t, Zxx = signal.stft(values, nperseg=nperseg, noverlap=noverlap)
    magnitude = np.abs(Zxx)
    
    print(f"[短时傅里叶变换] Computed STFT")
    return {
        "status": "success",
        "time_bins": len(t),
        "frequency_bins": len(f),
        "magnitude_shape": magnitude.shape
    }
