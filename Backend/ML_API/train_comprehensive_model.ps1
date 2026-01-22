#!/usr/bin/env pwsh

# Train comprehensive model with advanced configurations
# This script trains a model with multiple configurations and techniques

$ScriptPath = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location -Path $ScriptPath

Write-Host "Training comprehensive model with advanced settings..." -ForegroundColor Cyan

python train_comprehensive_model.py

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Comprehensive training completed successfully" -ForegroundColor Green
} else {
    Write-Host "❌ Training failed with error code $LASTEXITCODE" -ForegroundColor Red
}
