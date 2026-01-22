# ML Integration Test Steps

## Step 1: Start ML Model Service
```powershell
cd "c:\Users\munmu\Downloads\AOP Project (2)\AOP Project\Backend\ML Integration\ML_Model"
python app.py
# Should show: "Running on http://0.0.0.0:5000"
```

## Step 2: Start Backend Spring Boot
```powershell
cd "c:\Users\munmu\Downloads\AOP Project (2)\AOP Project\Backend"
mvn spring-boot:run
# Should show: "Started ... in X seconds"
```

## Step 3: Test ML Service Directly
```powershell
# Test health check
curl "http://localhost:5000/api/ml/health"

# Test with image file
$filePath = "C:\Path\To\Test\Image.jpg"
$file = Get-Item $filePath
$fileBytes = [System.IO.File]::ReadAllBytes($filePath)

$form = @{
    file = $fileBytes
    cropType = "Test"
}

# Use Invoke-WebRequest for multipart form data
Invoke-WebRequest -Uri "http://localhost:5000/api/ml/detect" -Method POST -Form $form
```

## Step 4: Test Backend API
```powershell
# Upload image to backend
$filePath = "C:\Path\To\Test\Image.jpg"
$fileStream = [System.IO.File]::OpenRead($filePath)
$form = @{
    file = $fileStream
}

$response = Invoke-WebRequest -Uri "http://localhost:8080/api/disease/detect" `
    -Method POST -Form $form

$response.Content | ConvertFrom-Json | Format-Object
```

## Step 5: Verify Response Fields
Expected response should contain:
- ✅ diseaseEnglish
- ✅ diseaseBengali
- ✅ confidence (should be percentage like "95.3%")
- ✅ cropType (should be "Detected by ML Model")
- ✅ severityEnglish
- ✅ severityBengali
- ✅ treatmentEnglish
- ✅ treatmentBengali
- ✅ preventionEnglish
- ✅ preventionBengali
- ✅ accuracy (should be "✅ ML Model Prediction...")
- ✅ detectionDate

## Debugging Checklist
- [ ] ML service running on port 5000?
- [ ] Backend running on port 8080?
- [ ] Flask app.py loaded model successfully?
- [ ] Backend logs show "✅ ML API call successful"?
- [ ] Response contains "disease" field (triggers ML result path)?
- [ ] All field names match exactly between Flask and Backend?

## Common Issues

### Issue 1: Backend showing demo data instead of real prediction
**Cause:** ML API call failing
**Solution:** Check Backend logs for "Failed to call ML API" message

### Issue 2: Some fields missing (NULL or undefined)
**Cause:** Field name mismatch between Flask and Backend
**Solution:** Check field extraction in formatMLPredictionResult()

### Issue 3: Confidence showing "0%" instead of actual percentage
**Cause:** Flask not returning confidence field properly
**Solution:** Check train_model.py predict() method returns confidence

### Issue 4: Crop type showing "Unknown"
**Cause:** Backend doesn't auto-detect crop from image
**Solution:** This is normal - ML detects disease but Backend sends "Detected by ML Model" for crop type
