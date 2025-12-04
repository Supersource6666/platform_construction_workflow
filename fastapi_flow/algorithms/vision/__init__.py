"""Machine vision algorithms package.

Provides simple placeholder implementations for:
- load_image: load image bytes or path
- detect_lines: detect boxes/lines in an image (returns boxes)
- ocr_text: run OCR on image regions
- save_results: assemble and persist JSON

These are intentionally lightweight and use standard libraries so they run without heavy ML deps.
"""

from .load_image import load_image
from .detect_lines import detect_lines
from .ocr_text import ocr_text
from .save_results import save_results
