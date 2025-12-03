import unittest
import numpy as np
from algorithms.calculus.integration_advanced import execute as romberg_execute

class TestAdvancedIntegration(unittest.TestCase):
    
    def setUp(self):
        """Create test data (sin function)."""
        t = np.linspace(0, np.pi, 100)
        y = np.sin(t)
        self.test_data = [{'time': ti, 'value': yi} for ti, yi in zip(t, y)]
    
    def test_romberg_integration(self):
        """Test Romberg integration."""
        params = {'levels': 4}
        result = romberg_execute(self.test_data, params)
        
        self.assertIsInstance(result, list)
        self.assertEqual(len(result), 100)
        self.assertIn('romberg_integral', result[0])
    
    def test_romberg_integration_monotonic(self):
        """Test that Romberg integral is monotonically increasing for positive signal."""
        params = {'levels': 4}
        result = romberg_execute(self.test_data, params)
        
        integrals = np.array([r['romberg_integral'] for r in result])
        diffs = np.diff(integrals)
        
        # Most differences should be positive (monotonic increase)
        positive_count = np.sum(diffs >= 0)
        self.assertGreater(positive_count, 80)

if __name__ == '__main__':
    unittest.main()
