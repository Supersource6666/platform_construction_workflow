import numpy as np
import pandas as pd

NODE_NAME = "快速傅里叶变换（FFT）"

def execute(input_data, params):
    """
    Compute Fast Fourier Transform (FFT) of input signal.
    
    params:
        - sample_rate: Sampling rate (default: 100)
    """
    if input_data is None:
        raise ValueError("FFT requires input data")
    
    if isinstance(input_data, list) and len(input_data) > 0 and isinstance(input_data[0], dict):
        df = pd.DataFrame(input_data)
    else:
        df = input_data if isinstance(input_data, pd.DataFrame) else pd.DataFrame(input_data)
    
    sample_rate = float(params.get("sample_rate", 100))
    
    if 'value' not in df.columns:
        raise ValueError("Input data must contain 'value' column")
    
    values = df['value'].values
    n = len(values)
    
    # Compute FFT
    fft_values = np.fft.fft(values)
    frequencies = np.fft.fftfreq(n, 1/sample_rate)
    magnitude = np.abs(fft_values)
    phase = np.angle(fft_values)
    
    # Return positive frequencies only
    positive_freq_idx = frequencies >= 0
    
    result_df = pd.DataFrame({
        'frequency': frequencies[positive_freq_idx],
        'magnitude': magnitude[positive_freq_idx],
        'phase': phase[positive_freq_idx]
    })
    
    print(f"[快速傅里叶变换] Computed FFT with {n} samples")
    return result_df.to_dict(orient='records')
