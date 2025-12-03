# Example algorithm: Load data

NODE_NAME = "LoadNode"

def execute(input_data, params):
    import pandas as pd
    file = params.get("file")
    if not file:
        raise ValueError("Parameter 'file' is required for LoadNode")
    print(f"[LoadNode] Loading file: {file}")
    # In a real app, you'd handle file paths securely
    # For demonstration, we assume the file is in the fastapi-flow directory
    try:
        return pd.read_csv(file)
    except FileNotFoundError:
        raise FileNotFoundError(f"Could not find the file '{file}'. Make sure it's in the 'fastapi-flow' directory.")
