import numpy as np
import pandas as pd
from scipy import signal

NODE_NAME = "低通滤波（FIR 低通）"

def execute(input_data, params):
    """
    Apply FIR low-pass filter to input data.
    
    params:
        - cutoff_frequency: Cutoff frequency (default: 0.5)
        - order: Filter order (default: 51)
    """
    if input_data is None:
        raise ValueError("Low-pass filter requires input data")
    
    # Convert input to DataFrame if it's a list of dicts
    if isinstance(input_data, list) and len(input_data) > 0 and isinstance(input_data[0], dict):
        df = pd.DataFrame(input_data)
    else:
        df = input_data if isinstance(input_data, pd.DataFrame) else pd.DataFrame(input_data)
    
    cutoff = float(params.get("cutoff_frequency", 0.5))
    order = int(params.get("order", 51))
    
    # Design FIR filter
    h = signal.firwin(order, cutoff)
    
    # Apply filter
    if 'value' in df.columns:
        filtered = signal.convolve(df['value'].values, h, mode='same')
        df['value'] = filtered
    
    print(f"[低通滤波] Applied FIR low-pass filter with cutoff={cutoff}")
    return df.to_dict(orient='records')
