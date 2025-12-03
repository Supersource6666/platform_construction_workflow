import numpy as np
import pandas as pd

NODE_NAME = "自适应滤波（LMS 自适应）"

def execute(input_data, params):
    """
    Apply LMS adaptive filter to input data.
    
    params:
        - filter_order: Filter order (default: 10)
        - step_size: LMS step size (default: 0.01)
    """
    if input_data is None:
        raise ValueError("Adaptive filter requires input data")
    
    if isinstance(input_data, list) and len(input_data) > 0 and isinstance(input_data[0], dict):
        df = pd.DataFrame(input_data)
    else:
        df = input_data if isinstance(input_data, pd.DataFrame) else pd.DataFrame(input_data)
    
    filter_order = int(params.get("filter_order", 10))
    step_size = float(params.get("step_size", 0.01))
    
    if 'value' not in df.columns:
        raise ValueError("Input data must contain 'value' column")
    
    x = df['value'].values
    n = len(x)
    
    # Initialize filter weights
    w = np.zeros(filter_order)
    y = np.zeros(n)
    
    for i in range(filter_order, n):
        x_window = x[i-filter_order:i][::-1]
        y[i] = np.dot(w, x_window)
        error = x[i] - y[i]
        w = w + step_size * error * x_window
    
    df['adaptive_filtered'] = y
    print(f"[自适应滤波] Applied LMS adaptive filter")
    return df.to_dict(orient='records')
