"""Persist vision results as JSON-compatible structure or file.

Provides `save_results(results, path=None)` which either returns a JSON
string or writes to a file if `path` is provided. `results` is expected to be
an object containing detections and OCR outputs.
"""
import json
from typing import Any, Dict, Optional


def save_results(results: Dict[str, Any], path: Optional[str] = None) -> str:
    """Serialize `results` to JSON and optionally write to `path`.

    Args:
        results: dictionary of detection/ocr results.
        path: optional file path to write JSON to.

    Returns:
        The JSON string representation.
    """
    json_str = json.dumps(results, ensure_ascii=False, indent=2)
    if path:
        with open(path, 'w', encoding='utf-8') as f:
            f.write(json_str)
    return json_str
