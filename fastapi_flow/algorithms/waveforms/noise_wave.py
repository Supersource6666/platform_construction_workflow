import numpy as np
import pandas as pd

NODE_NAME = "随机噪声波形"

def execute(input_data, params):
    """
    Generate random noise (Gaussian white noise).
    
    params:
        - amplitude: Noise amplitude (standard deviation) (default: 1.0)
        - duration: Duration in seconds (default: 1.0)
        - sample_rate: Sampling rate in Hz (default: 100)
        - seed: Random seed for reproducibility (default: None)
    """
    amplitude = float(params.get("amplitude", 1.0))
    duration = float(params.get("duration", 1.0))
    sample_rate = float(params.get("sample_rate", 100))
    seed = params.get("seed")
    
    if seed is not None:
        np.random.seed(int(seed))
    
    t = np.linspace(0, duration, int(sample_rate * duration), endpoint=False)
    y = amplitude * np.random.randn(len(t))
    
    result = [{'time': float(ti), 'value': float(yi)} for ti, yi in zip(t, y)]
    print(f"[随机噪声波形] Generated random noise with amplitude={amplitude}")
    return result
