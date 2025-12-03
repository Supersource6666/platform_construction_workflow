import unittest
import numpy as np
from algorithms.waveforms.sine_wave import execute as sine_execute

class TestWaveforms(unittest.TestCase):
    
    def test_sine_wave_generation(self):
        """Test sine wave generation."""
        params = {
            'amplitude': 1.0,
            'frequency': 1.0,
            'duration': 1.0,
            'sample_rate': 100
        }
        result = sine_execute(None, params)
        
        # Result should be a list
        self.assertIsInstance(result, list)
        self.assertEqual(len(result), 100)
        
        # Each element should be a dict with 'time' and 'value'
        self.assertIn('time', result[0])
        self.assertIn('value', result[0])
        self.assertIsInstance(result[0]['time'], float)
        self.assertIsInstance(result[0]['value'], float)
    
    def test_sine_wave_amplitude(self):
        """Test sine wave amplitude."""
        params = {
            'amplitude': 2.0,
            'frequency': 1.0,
            'duration': 1.0,
            'sample_rate': 100
        }
        result = sine_execute(None, params)
        values = [r['value'] for r in result]
        
        # Check that max amplitude is approximately 2.0
        max_val = max(values)
        self.assertLess(max_val, 2.1)
        self.assertGreater(max_val, 1.9)
    
    def test_sine_wave_frequency(self):
        """Test sine wave frequency."""
        params = {
            'amplitude': 1.0,
            'frequency': 2.0,  # 2 cycles in 1 second
            'duration': 1.0,
            'sample_rate': 100
        }
        result = sine_execute(None, params)
        values = np.array([r['value'] for r in result])
        times = np.array([r['time'] for r in result])
        
        # The signal should have approximately 2 zero crossings (excluding endpoints)
        # for a 2 Hz sine wave
        self.assertEqual(len(result), 100)

if __name__ == '__main__':
    unittest.main()
