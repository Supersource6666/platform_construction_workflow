import numpy as np
import pandas as pd

NODE_NAME = "三角波函数"

def execute(input_data, params):
    """
    Generate a triangle wave.
    
    params:
        - amplitude: Wave amplitude (default: 1.0)
        - frequency: Wave frequency in Hz (default: 1.0)
        - duration: Duration in seconds (default: 1.0)
        - sample_rate: Sampling rate in Hz (default: 100)
    """
    amplitude = float(params.get("amplitude", 1.0))
    frequency = float(params.get("frequency", 1.0))
    duration = float(params.get("duration", 1.0))
    sample_rate = float(params.get("sample_rate", 100))
    
    t = np.linspace(0, duration, int(sample_rate * duration), endpoint=False)
    period = 1.0 / frequency
    normalized_t = (t % period) / period
    y = amplitude * np.where(normalized_t < 0.5, 4 * normalized_t - 1, 4 * (1 - normalized_t) - 1)
    
    result = [{'time': float(ti), 'value': float(yi)} for ti, yi in zip(t, y)]
    print(f"[三角波函数] Generated triangle wave with amplitude={amplitude}, frequency={frequency} Hz")
    return result
