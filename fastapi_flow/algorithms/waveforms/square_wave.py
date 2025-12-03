import numpy as np
import pandas as pd

NODE_NAME = "方波函数"

def execute(input_data, params):
    """
    Generate a square wave.
    
    params:
        - amplitude: Wave amplitude (default: 1.0)
        - frequency: Wave frequency in Hz (default: 1.0)
        - duration: Duration in seconds (default: 1.0)
        - sample_rate: Sampling rate in Hz (default: 100)
        - duty_cycle: Duty cycle as fraction 0-1 (default: 0.5)
    """
    amplitude = float(params.get("amplitude", 1.0))
    frequency = float(params.get("frequency", 1.0))
    duration = float(params.get("duration", 1.0))
    sample_rate = float(params.get("sample_rate", 100))
    duty_cycle = float(params.get("duty_cycle", 0.5))
    
    t = np.linspace(0, duration, int(sample_rate * duration), endpoint=False)
    period = 1.0 / frequency
    normalized_t = (t % period) / period
    y = amplitude * np.where(normalized_t < duty_cycle, 1, -1)
    
    # 返回列表格式而不是DataFrame
    result = [{'time': float(ti), 'value': float(yi)} for ti, yi in zip(t, y)]
    print(f"[方波函数] Generated square wave with amplitude={amplitude}, frequency={frequency} Hz, duty_cycle={duty_cycle}")
    return result
