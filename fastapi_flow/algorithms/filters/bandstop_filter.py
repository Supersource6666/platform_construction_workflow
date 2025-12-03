import numpy as np
import pandas as pd
from scipy import signal

NODE_NAME = "带阻滤波（notch filter）"

def execute(input_data, params):
    """
    Apply FIR bandstop (notch) filter to input data.
    
    params:
        - low_cutoff: Low cutoff frequency (default: 0.4)
        - high_cutoff: High cutoff frequency (default: 0.6)
        - order: Filter order (default: 51)
    """
    if input_data is None:
        raise ValueError("Bandstop filter requires input data")
    
    if isinstance(input_data, list) and len(input_data) > 0 and isinstance(input_data[0], dict):
        df = pd.DataFrame(input_data)
    else:
        df = input_data if isinstance(input_data, pd.DataFrame) else pd.DataFrame(input_data)
    
    low = float(params.get("low_cutoff", 0.4))
    high = float(params.get("high_cutoff", 0.6))
    order = int(params.get("order", 51))
    
    # Design FIR notch filter
    h = signal.firwin(order, [low, high], pass_zero=True)
    
    # Apply filter
    if 'value' in df.columns:
        filtered = signal.convolve(df['value'].values, h, mode='same')
        df['value'] = filtered
    
    print(f"[带阻滤波] Applied FIR bandstop filter with notch=[{low}, {high}]")
    return df.to_dict(orient='records')
