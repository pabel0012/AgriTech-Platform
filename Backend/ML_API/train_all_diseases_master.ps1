#!/usr/bin/env pwsh

# Train comprehensive model with all diseases
# This script trains a model with multiple crop diseases

$ScriptPath = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location -Path $ScriptPath

Write-Host "Training comprehensive disease detection model..." -ForegroundColor Cyan

python train_all_diseases_master.py

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Training completed successfully" -ForegroundColor Green
} else {
    Write-Host "❌ Training failed with error code $LASTEXITCODE" -ForegroundColor Red
}
