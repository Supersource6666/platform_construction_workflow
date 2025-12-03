import numpy as np
import pandas as pd
from scipy import signal

NODE_NAME = "带通滤波（数字带通）"

def execute(input_data, params):
    """
    Apply FIR bandpass filter to input data.
    
    params:
        - low_cutoff: Low cutoff frequency (default: 0.2)
        - high_cutoff: High cutoff frequency (default: 0.5)
        - order: Filter order (default: 51)
    """
    if input_data is None:
        raise ValueError("Bandpass filter requires input data")
    
    if isinstance(input_data, list) and len(input_data) > 0 and isinstance(input_data[0], dict):
        df = pd.DataFrame(input_data)
    else:
        df = input_data if isinstance(input_data, pd.DataFrame) else pd.DataFrame(input_data)
    
    low = float(params.get("low_cutoff", 0.2))
    high = float(params.get("high_cutoff", 0.5))
    order = int(params.get("order", 51))
    
    # Design FIR filter
    h = signal.firwin(order, [low, high], pass_zero=False)
    
    # Apply filter
    if 'value' in df.columns:
        filtered = signal.convolve(df['value'].values, h, mode='same')
        df['value'] = filtered
    
    print(f"[带通滤波] Applied FIR bandpass filter with cutoff=[{low}, {high}]")
    return df.to_dict(orient='records')
