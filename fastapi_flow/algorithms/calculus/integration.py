import numpy as np
import pandas as pd

NODE_NAME = "数值积分（梯形法）"

def execute(input_data, params):
    """
    Compute numerical integration using trapezoidal rule.
    
    params:
        - method: 'trapezoidal' or 'simpson' (default: 'trapezoidal')
    """
    if input_data is None:
        raise ValueError("Integration requires input data")
    
    if isinstance(input_data, list) and len(input_data) > 0 and isinstance(input_data[0], dict):
        df = pd.DataFrame(input_data)
    else:
        df = input_data if isinstance(input_data, pd.DataFrame) else pd.DataFrame(input_data)
    
    method = params.get("method", "trapezoidal")
    
    if 'value' not in df.columns:
        raise ValueError("Input data must contain 'value' column")
    
    values = df['value'].values
    
    if 'time' in df.columns:
        x = df['time'].values
        dx = np.diff(x)
    else:
        dx = np.ones(len(values) - 1)
    
    if method == 'trapezoidal':
        # Trapezoidal rule
        integral = np.cumsum((values[:-1] + values[1:]) / 2 * dx)
        integral = np.insert(integral, 0, 0)
    elif method == 'simpson':
        # Simpson's rule (simplified)
        if len(values) < 3:
            integral = np.cumsum(values * np.concatenate([[0], dx]))
        else:
            integral = np.zeros_like(values)
            for i in range(1, len(values) - 1):
                integral[i] = integral[i-1] + (values[i-1] + 4*values[i] + values[i+1]) / 6 * dx[i-1]
            integral[-1] = integral[-2] + (values[-2] + values[-1]) / 2 * dx[-1]
    else:
        integral = np.cumsum(values * np.concatenate([[0], dx]))
    
    df['integral'] = integral
    print(f"[数值积分] Applied {method} rule")
    return df.to_dict(orient='records')
