import numpy as np
import pandas as pd
from scipy import signal

NODE_NAME = "功率谱密度（PSD）"

def execute(input_data, params):
    """
    Compute Power Spectral Density (PSD) using Welch's method.
    
    params:
        - sample_rate: Sampling rate (default: 100)
        - nperseg: Length of each segment (default: 256)
    """
    if input_data is None:
        raise ValueError("PSD requires input data")
    
    if isinstance(input_data, list) and len(input_data) > 0 and isinstance(input_data[0], dict):
        df = pd.DataFrame(input_data)
    else:
        df = input_data if isinstance(input_data, pd.DataFrame) else pd.DataFrame(input_data)
    
    sample_rate = float(params.get("sample_rate", 100))
    nperseg = int(params.get("nperseg", 256))
    
    if 'value' not in df.columns:
        raise ValueError("Input data must contain 'value' column")
    
    values = df['value'].values
    
    # Compute PSD using Welch's method
    frequencies, psd = signal.welch(values, fs=sample_rate, nperseg=nperseg)
    
    result_df = pd.DataFrame({
        'frequency': frequencies,
        'psd': psd
    })
    
    print(f"[功率谱密度] Computed PSD using Welch's method")
    return result_df.to_dict(orient='records')
