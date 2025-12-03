import unittest
import pandas as pd
import numpy as np
from algorithms.filters.lowpass_filter import execute as lowpass_execute

class TestFilters(unittest.TestCase):
    
    def setUp(self):
        """Create test data."""
        t = np.linspace(0, 1, 100)
        # Signal with noise
        signal = np.sin(2 * np.pi * t) + 0.5 * np.random.randn(100)
        self.test_data = [{'time': ti, 'value': vi} for ti, vi in zip(t, signal)]
    
    def test_lowpass_filter_input(self):
        """Test low-pass filter execution."""
        params = {
            'cutoff_frequency': 0.3,
            'order': 51
        }
        result = lowpass_execute(self.test_data, params)
        
        self.assertIsInstance(result, list)
        self.assertEqual(len(result), 100)
        self.assertIn('value', result[0])
    
    def test_lowpass_filter_smoothing(self):
        """Test that low-pass filter smooths the signal."""
        params = {
            'cutoff_frequency': 0.1,
            'order': 51
        }
        result = lowpass_execute(self.test_data, params)
        filtered_values = np.array([r['value'] for r in result])
        original_values = np.array([r['value'] for r in self.test_data])
        
        # Filtered signal should have lower variance
        self.assertLess(np.var(filtered_values), np.var(original_values))

if __name__ == '__main__':
    unittest.main()
