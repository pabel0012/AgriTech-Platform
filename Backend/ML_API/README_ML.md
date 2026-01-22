# ML_API Documentation

## Overview
This is the Machine Learning API for crop disease detection and soil analysis. The API provides endpoints for image-based disease detection and soil classification.

## Installation

### Requirements
- Python 3.8+
- TensorFlow 2.x
- FastAPI or Flask
- pillow
- numpy
- scikit-learn

### Setup
```bash
pip install -r requirements.txt
```

## Models

### 1. Crop Disease Detection Model
- **File**: `new_9diseases_model.keras`
- **Classes**: 9 crop diseases
- **Input**: 224x224 RGB images
- **Output**: Disease class probability

### 2. Soil Analysis Model
- **File**: `soil_analysis_model.keras`
- **Classes**: Soil types/conditions
- **Input**: 224x224 RGB images
- **Output**: Soil class probability

## API Endpoints

### Disease Detection
```
POST /detect
Input: Image file
Output: {
  "disease": "disease_name",
  "confidence": 0.95,
  "recommendations": "..."
}
```

### Soil Analysis
```
POST /soil-analyze
Input: Image file
Output: {
  "soil_type": "soil_type_name",
  "confidence": 0.92,
  "recommendations": "..."
}
```

### Health Check
```
GET /health
Output: {"status": "OK"}
```

## Running the API

### Using Flask
```bash
python app.py
```

### Using FastAPI
```bash
uvicorn app:app --reload
```

## Testing

### Test Model
```bash
python test_model.py
```

### Test API
```bash
python test_api.py
```

### Validate Images
```bash
python find_bad_image.py
```

## Training New Models

### Basic Training
```bash
python train_model.py
```

### All Diseases Master Model
```bash
python train_all_diseases_master.py
```

### Comprehensive Model
```bash
python train_comprehensive_model.py
```

### Soil Model
```bash
python train_soil_model.py
```

## Data Preprocessing

### Clean Dataset
```bash
python clean_dataset.py
```

### Remove Corrupted Images
```bash
python clean_corrupted_images.py
```

### Pre-clean Before Training
```bash
python pre_clean_dataset.py
```

## Dataset Structure
```
dataset/
  ├── Healthy/
  ├── Leaf Blight/
  ├── Leaf Spot/
  ├── Powdery Mildew/
  ├── Rust/
  ├── Early Blight/
  ├── Late Blight/
  └── [other disease folders]/
```

## Model Files
- `new_9diseases_model.keras` - Primary disease detection model
- `soil_analysis_model.keras` - Soil analysis model
- `*.json` - Class name mappings

## Troubleshooting

### Low Accuracy
1. Check dataset quality
2. Run `pre_clean_dataset.py`
3. Remove corrupted images with `clean_corrupted_images.py`
4. Retrain with more epochs

### Memory Issues
1. Reduce batch size
2. Use mixed precision training
3. Process images in batches

### API Not Starting
1. Check port availability
2. Verify all dependencies installed
3. Check model files exist

## Performance Tips
- Use GPU acceleration for training
- Implement image caching
- Use model quantization for inference
- Implement request batching

## License
Proprietary - Crop Health AI System
