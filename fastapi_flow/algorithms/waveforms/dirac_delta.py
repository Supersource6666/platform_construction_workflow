import numpy as np
import pandas as pd

NODE_NAME = "狄拉克函数（Delta 函数）"

def execute(input_data, params):
    """
    Generate a Dirac delta function (impulse).
    
    params:
        - amplitude: Impulse amplitude (default: 1.0)
        - position: Position of impulse as fraction of duration (default: 0.5)
        - duration: Duration in seconds (default: 1.0)
        - sample_rate: Sampling rate in Hz (default: 100)
    """
    amplitude = float(params.get("amplitude", 1.0))
    position = float(params.get("position", 0.5))
    duration = float(params.get("duration", 1.0))
    sample_rate = float(params.get("sample_rate", 100))
    
    t = np.linspace(0, duration, int(sample_rate * duration), endpoint=False)
    y = np.zeros_like(t)
    impulse_idx = int(position * len(t))
    if 0 <= impulse_idx < len(y):
        y[impulse_idx] = amplitude
    
    result = [{'time': float(ti), 'value': float(yi)} for ti, yi in zip(t, y)]
    print(f"[狄拉克函数] Generated Dirac delta function with amplitude={amplitude} at position {position}")
    return result
