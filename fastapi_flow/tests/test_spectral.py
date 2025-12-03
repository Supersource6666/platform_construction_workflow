import unittest
import numpy as np
from algorithms.spectral.fft import execute as fft_execute
from algorithms.spectral.psd import execute as psd_execute
from algorithms.spectral.stft import execute as stft_execute
from algorithms.spectral.wavelet import execute as wavelet_execute

class TestSpectralAnalysis(unittest.TestCase):
    
    def setUp(self):
        """Create test data."""
        t = np.linspace(0, 1, 200)
        # 5 Hz signal
        signal = np.sin(2 * np.pi * 5 * t)
        self.test_data = [{'time': ti, 'value': vi} for ti, vi in zip(t, signal)]
    
    def test_fft_execution(self):
        """Test FFT computation."""
        params = {'sample_rate': 200}
        result = fft_execute(self.test_data, params)
        
        self.assertIsInstance(result, list)
        self.assertIn('frequency', result[0])
        self.assertIn('magnitude', result[0])
        self.assertIn('phase', result[0])
    
    def test_psd_execution(self):
        """Test PSD computation."""
        params = {
            'sample_rate': 200,
            'nperseg': 64
        }
        result = psd_execute(self.test_data, params)
        
        self.assertIsInstance(result, list)
        self.assertIn('frequency', result[0])
        self.assertIn('psd', result[0])
    
    def test_stft_execution(self):
        """Test STFT computation."""
        params = {
            'nperseg': 64,
            'noverlap': 32
        }
        result = stft_execute(self.test_data, params)
        
        self.assertIsInstance(result, dict)
        self.assertEqual(result['status'], 'success')

if __name__ == '__main__':
    unittest.main()
