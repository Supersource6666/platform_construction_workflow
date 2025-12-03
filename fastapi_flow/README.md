# FastAPI Flow Executor

This backend service uses FastAPI to execute workflows defined by a graph structure. It dynamically loads algorithm nodes as plugins.

## How to Run

This backend server must be running for the `function_flow` frontend to work correctly.

### Using the PowerShell Script (Recommended)

1.  **Edit `start_backend.ps1`**: Open the `start_backend.ps1` file and replace `"your_conda_env_name"` with the actual name of your Conda environment where the dependencies are installed.

2.  **Run the script**: Open PowerShell, navigate to this `fastapi-flow` directory, and run the script:
    ```powershell
    .\start_backend.ps1
    ```
    If you encounter an execution policy error, you may need to run this first:
    ```powershell
    Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
    ```

### Manual Steps

1.  **Activate Conda Environment**: Open your terminal (PowerShell or CMD) and activate your Conda environment:
    ```bash
    conda activate your_conda_env_name
    ```

2.  **Install Dependencies**: If you haven't already, install the required packages:
    ```bash
    pip install -r requirements.txt
    ```

3.  **Start the Server**:
    ```bash
    uvicorn main:app --reload --port 8000
    ```

The application will be available at `http://127.0.0.1:8000`.

The API endpoint for executing flows is `POST /api/run-flow`.
