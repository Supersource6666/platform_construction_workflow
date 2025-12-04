"""Simple line/box detection placeholder.

This module provides `detect_lines(image)` which returns a list of bounding
boxes representing detected lines/boxes in the image. It's a lightweight
implementation using edge detection + contour approximation from OpenCV if
available, otherwise a naive grid-scan fallback.
"""
from typing import List, Dict, Tuple

try:
    import cv2
    import numpy as np
    _HAS_CV2 = True
except Exception:
    _HAS_CV2 = False


def detect_lines(pil_image) -> List[Dict]:
    """Detect rectangular boxes/lines in the image and return list of boxes.

    Each box is a dict: {"x": int, "y": int, "w": int, "h": int}

    Note: This is a simple heuristic useful for prototyping. For production
    replace with a proper object-detection model.
    """
    boxes = []
    if _HAS_CV2:
        # convert PIL to OpenCV image
        import numpy as np
        cv_img = cv2.cvtColor(np.array(pil_image), cv2.COLOR_RGB2BGR)
        gray = cv2.cvtColor(cv_img, cv2.COLOR_BGR2GRAY)
        blurred = cv2.GaussianBlur(gray, (5, 5), 0)
        edges = cv2.Canny(blurred, 50, 150)
        contours, _ = cv2.findContours(edges, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
        for cnt in contours:
            x, y, w, h = cv2.boundingRect(cnt)
            # ignore very small regions
            if w < 20 or h < 10:
                continue
            boxes.append({"x": int(x), "y": int(y), "w": int(w), "h": int(h)})
        # sort by top-left
        boxes = sorted(boxes, key=lambda b: (b["y"], b["x"]))
        return boxes

    # Fallback: naive grid detection by scanning brightness differences
    w, h = pil_image.size
    pixels = pil_image.convert("L")
    step_x = max(20, w // 20)
    step_y = max(10, h // 20)
    for gy in range(0, h, step_y):
        for gx in range(0, w, step_x):
            # treat each grid cell as a candidate box
            box_w = min(step_x, w - gx)
            box_h = min(step_y, h - gy)
            if box_w <= 0 or box_h <= 0:
                continue
            boxes.append({"x": gx, "y": gy, "w": box_w, "h": box_h})
    return boxes
