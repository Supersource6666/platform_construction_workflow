"""Image loading utility.

Provides `load_image` which accepts either a file path or raw bytes and returns
Pillow Image object and metadata. We avoid heavy runtime deps beyond Pillow.
"""
from io import BytesIO
from typing import Tuple, Dict

from PIL import Image


def load_image(source) -> Tuple[Image.Image, Dict]:
    """Load an image from a file path or bytes.

    Args:
        source: str path or bytes-like object.

    Returns:
        (PIL.Image, metadata dict)
    """
    if isinstance(source, (bytes, bytearray)):
        img = Image.open(BytesIO(source)).convert("RGB")
        meta = {"source_type": "bytes", "size": img.size}
        return img, meta

    if isinstance(source, str):
        img = Image.open(source).convert("RGB")
        meta = {"source_type": "path", "path": source, "size": img.size}
        return img, meta

    raise TypeError("Unsupported image source type: must be path or bytes")
