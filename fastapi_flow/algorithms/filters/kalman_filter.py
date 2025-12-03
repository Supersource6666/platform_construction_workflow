import numpy as np
import pandas as pd

NODE_NAME = "卡尔曼滤波（线性 KF）"

def execute(input_data, params):
    """
    Apply Kalman filter to input data.
    
    params:
        - process_variance: Process noise variance (default: 0.001)
        - measurement_variance: Measurement noise variance (default: 0.1)
    """
    if input_data is None:
        raise ValueError("Kalman filter requires input data")
    
    if isinstance(input_data, list) and len(input_data) > 0 and isinstance(input_data[0], dict):
        df = pd.DataFrame(input_data)
    else:
        df = input_data if isinstance(input_data, pd.DataFrame) else pd.DataFrame(input_data)
    
    q = float(params.get("process_variance", 0.001))
    r = float(params.get("measurement_variance", 0.1))
    
    if 'value' not in df.columns:
        raise ValueError("Input data must contain 'value' column")
    
    z = df['value'].values
    n = len(z)
    
    # Kalman filter
    x = np.zeros(n)
    p = np.ones(n)
    
    x[0] = z[0]
    p[0] = r
    
    for k in range(1, n):
        # Predict
        x_pred = x[k-1]
        p_pred = p[k-1] + q
        
        # Update
        k_gain = p_pred / (p_pred + r)
        x[k] = x_pred + k_gain * (z[k] - x_pred)
        p[k] = (1 - k_gain) * p_pred
    
    df['kalman_filtered'] = x
    print(f"[卡尔曼滤波] Applied linear Kalman filter")
    return df.to_dict(orient='records')
