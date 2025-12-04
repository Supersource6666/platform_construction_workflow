"""OCR text recognition helper.

This module exposes `ocr_text(image, boxes=None)` which returns a list of
recognized text entries for the provided image or for specific regions.

We use `pytesseract` if available; otherwise return placeholder empty strings.
"""
from typing import List, Dict, Tuple

try:
    import pytesseract
    _HAS_TESSERACT = True
except Exception:
    _HAS_TESSERACT = False


def ocr_text(pil_image, boxes=None) -> List[Dict]:
    """Run OCR on the image or specified boxes.

    Args:
        pil_image: PIL.Image
        boxes: optional list of boxes as dicts {x,y,w,h}; if None, run OCR on whole image.

    Returns:
        List of dicts: {"box": {...}, "text": str}
    """
    results = []
    if boxes is None:
        boxes = [{"x": 0, "y": 0, "w": pil_image.width, "h": pil_image.height}]

    for box in boxes:
        x, y, w, h = box.get("x", 0), box.get("y", 0), box.get("w", pil_image.width), box.get("h", pil_image.height)
        region = pil_image.crop((x, y, x + w, y + h))
        text = ""
        if _HAS_TESSERACT:
            try:
                text = pytesseract.image_to_string(region, lang='chi_sim+eng')
            except Exception:
                text = pytesseract.image_to_string(region)
        else:
            # Placeholder: return empty string (user can enable pytesseract)
            text = ""
        results.append({"box": box, "text": text.strip()})
    return results
