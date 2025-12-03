import pandas as pd
import json
import os

NODE_NAME = "数据保存"

def execute(input_data, params):
    """
    Save data to file (CSV or JSON format).
    
    params:
        - filename: Output filename (required)
        - format: 'csv' or 'json' (default: 'csv')
    """
    if input_data is None:
        raise ValueError("Save data requires input data")
    
    filename = params.get("filename")
    if not filename:
        raise ValueError("Filename parameter is required")
    
    file_format = params.get("format", "csv").lower()
    
    # Convert to DataFrame
    if isinstance(input_data, list) and len(input_data) > 0 and isinstance(input_data[0], dict):
        df = pd.DataFrame(input_data)
    else:
        df = input_data if isinstance(input_data, pd.DataFrame) else pd.DataFrame(input_data)
    
    # Ensure output directory exists
    os.makedirs('output', exist_ok=True)
    filepath = os.path.join('output', filename)
    
    try:
        if file_format == 'csv':
            df.to_csv(filepath, index=False)
        elif file_format == 'json':
            df.to_json(filepath, orient='records')
        else:
            raise ValueError(f"Unsupported format: {file_format}")
        
        print(f"[数据保存] Saved data to {filepath}")
        return {"status": "success", "filepath": filepath, "rows": len(df)}
    except Exception as e:
        raise ValueError(f"Failed to save data: {str(e)}")
