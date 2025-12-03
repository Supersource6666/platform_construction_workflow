import numpy as np
import pandas as pd

NODE_NAME = "阶跃函数（单位阶跃函数）"

def execute(input_data, params):
    """
    Generate a step function (unit step function).
    
    params:
        - amplitude: Step amplitude (default: 1.0)
        - step_time: Time at which step occurs as fraction of duration (default: 0.5)
        - duration: Duration in seconds (default: 1.0)
        - sample_rate: Sampling rate in Hz (default: 100)
    """
    amplitude = float(params.get("amplitude", 1.0))
    step_time = float(params.get("step_time", 0.5))
    duration = float(params.get("duration", 1.0))
    sample_rate = float(params.get("sample_rate", 100))
    
    t = np.linspace(0, duration, int(sample_rate * duration), endpoint=False)
    y = np.where(t >= step_time * duration, amplitude, 0)
    
    result = [{'time': float(ti), 'value': float(yi)} for ti, yi in zip(t, y)]
    print(f"[阶跃函数] Generated unit step function with amplitude={amplitude} at time {step_time * duration}s")
    return result
