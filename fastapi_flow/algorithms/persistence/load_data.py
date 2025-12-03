import pandas as pd
import json
import os

NODE_NAME = "数据加载"

def execute(input_data, params):
    """
    Load data from file (CSV or JSON format).
    
    params:
        - filename: Input filename (required)
        - format: 'csv' or 'json' (default: 'csv')
    """
    filename = params.get("filename")
    if not filename:
        raise ValueError("Filename parameter is required")
    
    file_format = params.get("format", "csv").lower()
    
    # Check if file exists in multiple locations
    possible_paths = [
        filename,
        os.path.join('data', filename),
        os.path.join('input', filename),
        os.path.join('..', 'data', filename)
    ]
    
    filepath = None
    for path in possible_paths:
        if os.path.exists(path):
            filepath = path
            break
    
    if not filepath:
        raise FileNotFoundError(f"File '{filename}' not found in any expected location")
    
    try:
        if file_format == 'csv':
            df = pd.read_csv(filepath)
        elif file_format == 'json':
            df = pd.read_json(filepath)
        else:
            raise ValueError(f"Unsupported format: {file_format}")
        
        print(f"[数据加载] Loaded data from {filepath}")
        return df.to_dict(orient='records')
    except Exception as e:
        raise ValueError(f"Failed to load data: {str(e)}")
