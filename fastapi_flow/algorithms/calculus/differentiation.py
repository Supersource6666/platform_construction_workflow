import numpy as np
import pandas as pd

NODE_NAME = "数值微分（中心差分法）"

def execute(input_data, params):
    """
    Compute numerical differentiation using central difference method.
    
    params:
        - method: 'central', 'forward', or 'backward' (default: 'central')
    """
    if input_data is None:
        raise ValueError("Differentiation requires input data")
    
    if isinstance(input_data, list) and len(input_data) > 0 and isinstance(input_data[0], dict):
        df = pd.DataFrame(input_data)
    else:
        df = input_data if isinstance(input_data, pd.DataFrame) else pd.DataFrame(input_data)
    
    method = params.get("method", "central")
    
    if 'value' not in df.columns:
        raise ValueError("Input data must contain 'value' column")
    
    values = df['value'].values
    derivative = np.zeros_like(values)
    
    if method == 'central':
        # Central difference
        derivative[1:-1] = (values[2:] - values[:-2]) / 2
        derivative[0] = values[1] - values[0]
        derivative[-1] = values[-1] - values[-2]
    elif method == 'forward':
        # Forward difference
        derivative[:-1] = values[1:] - values[:-1]
        derivative[-1] = derivative[-2]
    elif method == 'backward':
        # Backward difference
        derivative[1:] = values[1:] - values[:-1]
        derivative[0] = derivative[1]
    
    df['derivative'] = derivative
    print(f"[数值微分] Applied {method} difference method")
    return df.to_dict(orient='records')
