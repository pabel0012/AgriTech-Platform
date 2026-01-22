@echo off
REM Train comprehensive model with all diseases
REM This script trains a model with multiple crop diseases

cd /d "%~dp0"

echo Training comprehensive disease detection model...
python train_all_diseases_master.py

if %ERRORLEVEL% EQU 0 (
    echo ✅ Training completed successfully
) else (
    echo ❌ Training failed with error code %ERRORLEVEL%
)

pause
