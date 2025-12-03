import unittest
import numpy as np
from algorithms.calculus.differentiation import execute as diff_execute
from algorithms.calculus.integration import execute as int_execute

class TestCalculus(unittest.TestCase):
    
    def setUp(self):
        """Create test data (polynomial: y = x^2)."""
        t = np.linspace(0, 1, 100)
        y = t ** 2
        self.test_data = [{'time': ti, 'value': yi} for ti, yi in zip(t, y)]
    
    def test_differentiation(self):
        """Test numerical differentiation."""
        params = {'method': 'central'}
        result = diff_execute(self.test_data, params)
        
        self.assertIn('derivative', result[0])
        self.assertEqual(len(result), 100)
    
    def test_integration(self):
        """Test numerical integration."""
        params = {'method': 'trapezoidal'}
        result = int_execute(self.test_data, params)
        
        self.assertIn('integral', result[0])
        self.assertEqual(len(result), 100)

if __name__ == '__main__':
    unittest.main()
