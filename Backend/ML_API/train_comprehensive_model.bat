@echo off
REM Train comprehensive model with advanced configurations
REM This script trains a model with multiple configurations and techniques

cd /d "%~dp0"

echo Training comprehensive model with advanced settings...
python train_comprehensive_model.py

if %ERRORLEVEL% EQU 0 (
    echo ✅ Comprehensive training completed successfully
) else (
    echo ❌ Training failed with error code %ERRORLEVEL%
)

pause
