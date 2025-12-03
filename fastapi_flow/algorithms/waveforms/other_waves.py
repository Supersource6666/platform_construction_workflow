import numpy as np
import pandas as pd

# Dirac Delta Function
class DiracDeltaNode:
    NODE_NAME = "狄拉克函数（Delta 函数）"
    
    @staticmethod
    def execute(input_data, params):
        amplitude = float(params.get("amplitude", 1.0))
        position = float(params.get("position", 0.5))
        duration = float(params.get("duration", 1.0))
        sample_rate = float(params.get("sample_rate", 100))
        
        t = np.linspace(0, duration, int(sample_rate * duration), endpoint=False)
        y = np.zeros_like(t)
        impulse_idx = int(position * len(t))
        if 0 <= impulse_idx < len(y):
            y[impulse_idx] = amplitude
        
        df = pd.DataFrame({'time': t, 'value': y})
        print(f"[狄拉克函数] Generated Dirac delta function")
        return df.to_dict(orient='records')

# Step Function
class StepFunctionNode:
    NODE_NAME = "阶跃函数（单位阶跃函数）"
    
    @staticmethod
    def execute(input_data, params):
        amplitude = float(params.get("amplitude", 1.0))
        step_time = float(params.get("step_time", 0.5))
        duration = float(params.get("duration", 1.0))
        sample_rate = float(params.get("sample_rate", 100))
        
        t = np.linspace(0, duration, int(sample_rate * duration), endpoint=False)
        y = np.where(t >= step_time * duration, amplitude, 0)
        
        df = pd.DataFrame({'time': t, 'value': y})
        print(f"[阶跃函数] Generated unit step function")
        return df.to_dict(orient='records')

# Triangle Wave
class TriangleWaveNode:
    NODE_NAME = "三角波函数"
    
    @staticmethod
    def execute(input_data, params):
        amplitude = float(params.get("amplitude", 1.0))
        frequency = float(params.get("frequency", 1.0))
        duration = float(params.get("duration", 1.0))
        sample_rate = float(params.get("sample_rate", 100))
        
        t = np.linspace(0, duration, int(sample_rate * duration), endpoint=False)
        period = 1.0 / frequency
        normalized_t = (t % period) / period
        y = amplitude * np.where(normalized_t < 0.5, 4 * normalized_t - 1, 4 * (1 - normalized_t) - 1)
        
        df = pd.DataFrame({'time': t, 'value': y})
        print(f"[三角波函数] Generated triangle wave")
        return df.to_dict(orient='records')

# Square Wave
class SquareWaveNode:
    NODE_NAME = "方波函数"
    
    @staticmethod
    def execute(input_data, params):
        amplitude = float(params.get("amplitude", 1.0))
        frequency = float(params.get("frequency", 1.0))
        duration = float(params.get("duration", 1.0))
        sample_rate = float(params.get("sample_rate", 100))
        duty_cycle = float(params.get("duty_cycle", 0.5))
        
        t = np.linspace(0, duration, int(sample_rate * duration), endpoint=False)
        period = 1.0 / frequency
        normalized_t = (t % period) / period
        y = amplitude * np.where(normalized_t < duty_cycle, 1, -1)
        
        df = pd.DataFrame({'time': t, 'value': y})
        print(f"[方波函数] Generated square wave")
        return df.to_dict(orient='records')

# Sawtooth Wave
class SawtoothWaveNode:
    NODE_NAME = "锯齿波函数"
    
    @staticmethod
    def execute(input_data, params):
        amplitude = float(params.get("amplitude", 1.0))
        frequency = float(params.get("frequency", 1.0))
        duration = float(params.get("duration", 1.0))
        sample_rate = float(params.get("sample_rate", 100))
        
        t = np.linspace(0, duration, int(sample_rate * duration), endpoint=False)
        period = 1.0 / frequency
        normalized_t = (t % period) / period
        y = amplitude * (2 * normalized_t - 1)
        
        df = pd.DataFrame({'time': t, 'value': y})
        print(f"[锯齿波函数] Generated sawtooth wave")
        return df.to_dict(orient='records')

# Noise
class NoiseWaveNode:
    NODE_NAME = "随机噪声波形"
    
    @staticmethod
    def execute(input_data, params):
        amplitude = float(params.get("amplitude", 1.0))
        duration = float(params.get("duration", 1.0))
        sample_rate = float(params.get("sample_rate", 100))
        seed = params.get("seed")
        
        if seed is not None:
            np.random.seed(int(seed))
        
        t = np.linspace(0, duration, int(sample_rate * duration), endpoint=False)
        y = amplitude * np.random.randn(len(t))
        
        df = pd.DataFrame({'time': t, 'value': y})
        print(f"[随机噪声波形] Generated random noise")
        return df.to_dict(orient='records')
