# Example algorithm: Filter data

NODE_NAME = "FilterNode"

def execute(input_data, params):
    if input_data is None:
        raise ValueError("FilterNode requires input data.")
    threshold = params.get("threshold")
    if threshold is None:
        raise ValueError("Parameter 'threshold' is required for FilterNode")
    
    print(f"[FilterNode] Filtering > {threshold}")
    # Ensure 'value' column exists
    if "value" not in input_data.columns:
        raise ValueError("Input data for FilterNode must contain a 'value' column.")
        
    return input_data[input_data["value"] > float(threshold)]
