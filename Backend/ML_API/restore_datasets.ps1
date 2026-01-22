#!/usr/bin/env pwsh

# Dataset Restoration and Population Script
# Creates sample dataset structure for crop disease detection and soil analysis

$projectRoot = "c:\Users\munmu\Downloads\AOP Project (2)\AOP Project"
$mlApiPath = "$projectRoot\Backend\ML_API"
$cropDiseasePath = "$mlApiPath\Crop Disease Detection Model"
$soilAnalysisPath = "$mlApiPath\soil analysis"
$datasetPath = "$mlApiPath\dataset"

# Disease classes for crop diseases
$diseaseClasses = @(
    "Healthy",
    "Leaf Blight",
    "Leaf Spot",
    "Powdery Mildew",
    "Rust",
    "Septoria Leaf Blotch",
    "Early Blight",
    "Late Blight",
    "Fusarium Wilt"
)

# Soil types
$soilTypes = @(
    "Loamy Soil",
    "Sandy Soil",
    "Clay Soil",
    "Silty Soil",
    "Peaty Soil"
)

Write-Host "Starting Dataset Restoration..." -ForegroundColor Cyan
Write-Host ""

# Create Crop Disease Detection Model structure
Write-Host "Creating Crop Disease Detection Model structure..." -ForegroundColor Yellow

if (-not (Test-Path $cropDiseasePath)) {
    New-Item -ItemType Directory -Path $cropDiseasePath -Force | Out-Null
    Write-Host "Folder created: $cropDiseasePath"
}

foreach ($disease in $diseaseClasses) {
    $diseasePath = Join-Path $cropDiseasePath $disease
    if (-not (Test-Path $diseasePath)) {
        New-Item -ItemType Directory -Path $diseasePath -Force | Out-Null
        Write-Host "  Created: $disease"
    }
}

# Create soil analysis structure
Write-Host ""
Write-Host "Creating Soil Analysis structure..." -ForegroundColor Yellow

if (-not (Test-Path $soilAnalysisPath)) {
    New-Item -ItemType Directory -Path $soilAnalysisPath -Force | Out-Null
    Write-Host "Folder created: $soilAnalysisPath"
}

foreach ($soil in $soilTypes) {
    $soilPath = Join-Path $soilAnalysisPath $soil
    if (-not (Test-Path $soilPath)) {
        New-Item -ItemType Directory -Path $soilPath -Force | Out-Null
        Write-Host "  Created: $soil"
    }
}

# Create main dataset structure
Write-Host ""
Write-Host "Creating main dataset structure..." -ForegroundColor Yellow

if (-not (Test-Path $datasetPath)) {
    New-Item -ItemType Directory -Path $datasetPath -Force | Out-Null
    Write-Host "Folder created: $datasetPath"
}

foreach ($disease in $diseaseClasses) {
    $diseasePath = Join-Path $datasetPath $disease
    if (-not (Test-Path $diseasePath)) {
        New-Item -ItemType Directory -Path $diseasePath -Force | Out-Null
        Write-Host "  Created: $disease"
    }
}

# Summary
Write-Host ""
Write-Host "Dataset Restoration Complete!" -ForegroundColor Green
Write-Host "=================================================" -ForegroundColor Green
Write-Host ""
Write-Host "Directories Created:"
Write-Host "  - Crop Disease Detection Model: 9 disease folders"
Write-Host "  - Soil Analysis: 5 soil type folders"
Write-Host "  - Training Dataset: 9 disease folders"
Write-Host ""
Write-Host "Paths:"
Write-Host "  - $cropDiseasePath"
Write-Host "  - $soilAnalysisPath"
Write-Host "  - $datasetPath"
Write-Host ""
Write-Host "Next Step: Add image files to these folders"
Write-Host ""
