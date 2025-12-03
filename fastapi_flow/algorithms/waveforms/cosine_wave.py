import numpy as np

NODE_NAME = "余弦函数"

def execute(input_data, params):
    """
    Generate a cosine wave.
    """
    amplitude = float(params.get("amplitude", 1.0))
    frequency = float(params.get("frequency", 1.0))
    duration = float(params.get("duration", 1.0))
    sample_rate = float(params.get("sample_rate", 100))
    
    t = np.linspace(0, duration, int(sample_rate * duration), endpoint=False)
    y = amplitude * np.cos(2 * np.pi * frequency * t)
    
    # Convert to list of dicts
    result = [{'time': float(ti), 'value': float(yi)} for ti, yi in zip(t, y)]
    print(f"[余弦函数] Generated cosine wave with amplitude={amplitude}, frequency={frequency} Hz")
    return result
