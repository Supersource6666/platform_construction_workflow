import unittest
import numpy as np
from algorithms.filters.bandpass_filter import execute as bandpass_execute
from algorithms.filters.bandstop_filter import execute as bandstop_execute
from algorithms.filters.adaptive_filter import execute as adaptive_execute
from algorithms.filters.kalman_filter import execute as kalman_execute

class TestAdvancedFilters(unittest.TestCase):
    
    def setUp(self):
        """Create test data."""
        t = np.linspace(0, 1, 100)
        # Multi-frequency signal
        signal = np.sin(2 * np.pi * 5 * t) + 0.5 * np.sin(2 * np.pi * 20 * t)
        self.test_data = [{'time': ti, 'value': vi} for ti, vi in zip(t, signal)]
    
    def test_bandpass_filter(self):
        """Test bandpass filter."""
        params = {
            'low_cutoff': 0.1,
            'high_cutoff': 0.4,
            'order': 51
        }
        result = bandpass_execute(self.test_data, params)
        self.assertIsInstance(result, list)
        self.assertEqual(len(result), 100)
    
    def test_kalman_filter(self):
        """Test Kalman filter."""
        params = {
            'process_variance': 0.001,
            'measurement_variance': 0.1
        }
        result = kalman_execute(self.test_data, params)
        self.assertIsInstance(result, list)
        self.assertIn('kalman_filtered', result[0])

if __name__ == '__main__':
    unittest.main()
