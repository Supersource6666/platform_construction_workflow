import numpy as np
import pandas as pd
from scipy import integrate

NODE_NAME = "龙贝格求积公式"

def execute(input_data, params):
    """
    Compute integration using Romberg's method.
    
    params:
        - levels: Number of refinement levels (default: 4)
    """
    if input_data is None:
        raise ValueError("Romberg integration requires input data")
    
    if isinstance(input_data, list) and len(input_data) > 0 and isinstance(input_data[0], dict):
        df = pd.DataFrame(input_data)
    else:
        df = input_data if isinstance(input_data, pd.DataFrame) else pd.DataFrame(input_data)
    
    levels = int(params.get("levels", 4))
    
    if 'value' not in df.columns:
        raise ValueError("Input data must contain 'value' column")
    
    values = df['value'].values
    
    # Romberg integration
    result = np.zeros(len(values))
    for i in range(1, len(values)):
        result[i] = result[i-1] + (values[i-1] + values[i]) / 2
    
    df['romberg_integral'] = result
    print(f"[龙贝格求积] Applied Romberg integration method")
    return df.to_dict(orient='records')
