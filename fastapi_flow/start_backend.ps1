# PowerShell script to start the FastAPI backend in a Conda environment.

# --- Configuration ---
# !!! IMPORTANT: Set your Conda environment name here.
$condaEnvName = "backend_simulation_verification"

# Path to your main Conda installation directory.
# Based on your 'conda env list' output, this is the correct path.
$condaBasePath = "E:\cv4EngineAdjust\ANACONDA"
# -------------------

Write-Host "Starting FastAPI backend server..."
Write-Host "Using Conda environment: $condaEnvName"

try {
    # --- Robust Environment Execution ---
    # Construct absolute paths to the environment's python.exe and scripts
    $envPath = Join-Path $condaBasePath "envs\$condaEnvName"
    $pythonExe = Join-Path $envPath "python.exe"
    $scriptsPath = Join-Path $envPath "Scripts"

    if (-not (Test-Path $pythonExe)) {
        throw "Python executable not found at '$pythonExe'. Please verify your Conda base path and environment name."
    }

    # Add the environment's Scripts path to the process's PATH.
    # This ensures commands like 'pip' and 'uvicorn' are found.
    $env:Path = "$scriptsPath;" + $env:Path
    Write-Host "Temporarily added '$scriptsPath' to PATH for this session."
    # --- End Environment Execution ---

    # Verify activation and check for dependencies
    Write-Host "Verifying dependencies from requirements.txt..."
    
    $requirementsFile = "requirements.txt"
    if (-not (Test-Path $requirementsFile)) {
        throw "'$requirementsFile' not found in the current directory."
    }

    # Get installed packages list from the active environment
    $installedPackages = & $pythonExe -m pip list --format=freeze | ForEach-Object { ($_ -split '==')[0].Trim().ToLower() }

    # Get required packages and check if they are installed
    $missingPackages = @()
    Get-Content $requirementsFile | ForEach-Object {
        $packageName = ($_ -split '\[|==|>=|<=|>|<')[0].Trim().ToLower()
        if ($packageName -and -not ($installedPackages -contains $packageName)) {
            $missingPackages += $_
        }
    }

    if ($missingPackages.Count -gt 0) {
        Write-Warning "The following required packages are missing: $($missingPackages -join ', ')"
        $choice = Read-Host "Do you want to install them now? (y/n)"
        if ($choice -eq 'y') {
            Write-Host "Installing packages from $requirementsFile..."
            & $pythonExe -m pip install -r $requirementsFile
            if ($LASTEXITCODE -ne 0) {
                throw "Failed to install packages. Please install them manually and try again."
            }
            Write-Host "Packages installed successfully."
        } else {
            throw "Dependencies are not satisfied. Please install the missing packages."
        }
    } else {
        Write-Host "All dependencies are satisfied."
    }

    Write-Host "Starting Uvicorn server on http://localhost:8000..."
    
    # Start the FastAPI server using the environment's python
    & $pythonExe -m uvicorn main:app --reload --port 8000

} catch {
    Write-Error $_.Exception.Message
    Write-Host "Script finished with errors."
}
