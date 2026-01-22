# 🚀 CROP DISEASE DETECTION - QUICK START GUIDE

## ⚡ 5-Minute Quick Start (For Testing)

### **Terminal 1: Flask ML API** (Port 5000)
```bash
cd "Backend/ML_API"
python app.py
```
✅ **Expected:** Server running on http://localhost:5000

### **Terminal 2: Spring Boot Backend** (Port 8080)
```bash
cd Backend
mvn spring-boot:run
```
✅ **Expected:** Server running on http://localhost:8080

### **Terminal 3: Frontend** (Port 5173)
```bash
cd Frontend
npm install  # Only first time
npm run dev
```
✅ **Expected:** Running on http://localhost:5173

### **Test Everything:**
Open browser: **http://localhost:5173/crop-disease** (adjust route as needed)

---

## 📋 Complete Setup & Verification

### **STEP 1: Install Dependencies** (Only once)

#### Python
```bash
cd Backend/ML_API
pip install -r requirements.txt
```

#### Node.js
```bash
cd Frontend
npm install
```

### **STEP 2: Test Flask API**

```bash
cd Backend/ML_API
python test_api.py
```

**Expected Output:**
```
============================================================
  Testing Connection
============================================================
✅ API is running!
✅ Health check passed!
✅ Loaded 22 disease classes
✅ All tests passed!
```

### **STEP 3: Run Complete System**

#### Setup Database (First time only)
```bash
# Connect to PostgreSQL and run:
psql -U postgres -d smartagri_db -f Backend/src/main/resources/schema-disease-detection.sql
```

#### Terminal 1: ML API
```bash
cd Backend/ML_API
python app.py
```
Wait for: `Running on http://0.0.0.0:5000`

#### Terminal 2: Backend
```bash
cd Backend
mvn clean install
mvn spring-boot:run
```
Wait for: `Started AssignmentApplication`

#### Terminal 3: Frontend
```bash
cd Frontend
npm run dev
```
Wait for: `Local: http://localhost:5173`

#### Terminal 4: Test
```bash
# In another terminal, verify all are running:
curl http://localhost:5000/api/ml/health  # Flask
curl http://localhost:8080/actuator/health  # Spring Boot
```

---

## 🧪 Manual Testing Commands

### **Test 1: Check Flask API Health**
```bash
curl http://localhost:5000/api/ml/health
```

### **Test 2: Get All Disease Classes**
```bash
curl http://localhost:5000/api/ml/classes
```

### **Test 3: Test with Sample Image** (If you have an image)
```bash
curl -X POST http://localhost:5000/api/ml/detect \
  -F "image=@sample_tomato_leaf.jpg"
```

### **Test 4: Test Spring Boot Integration**
```bash
curl -X POST http://localhost:8080/api/disease/detect \
  -F "file=@sample_image.jpg" \
  -F "cropType=Tomato"
```

---

## 🎯 What Each Component Does

### **Flask ML API** (Backend/ML_API/app.py)
- **Port:** 5000
- **Purpose:** Disease detection using trained CNN model
- **Endpoints:**
  - `GET /` - Home
  - `GET /api/ml/health` - Health check
  - `GET /api/ml/classes` - Get all classes
  - `POST /api/ml/detect` - Detect disease from image

### **Spring Boot Backend** (Backend/src/main)
- **Port:** 8080
- **Purpose:** API gateway, database integration
- **Endpoints:**
  - `POST /api/disease/detect` - Detect disease (calls Flask)
  - `GET /api/disease/health` - Health check

### **Frontend** (Frontend/src)
- **Port:** 5173
- **Purpose:** User interface for uploading images
- **Component:** `components/DiseaseDetection.jsx`

---

## 📊 Expected System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    FRONTEND (React)                      │
│                  http://localhost:5173                   │
└────────────────────────┬────────────────────────────────┘
                         │ (HTTP Requests)
                         ▼
┌─────────────────────────────────────────────────────────┐
│            SPRING BOOT BACKEND (Java)                   │
│                http://localhost:8080                    │
│   ┌─────────────────────────────────────────────────┐   │
│   │    /api/disease/detect (Multipart)              │   │
│   └──────────────┬──────────────────────────────────┘   │
└────────────────┼───────────────────────────────────────┘
                 │ (REST Call + Image)
                 ▼
┌─────────────────────────────────────────────────────────┐
│          FLASK ML API (Python)                          │
│            http://localhost:5000                        │
│   ┌─────────────────────────────────────────────────┐   │
│   │  Model: best_model.keras (MobileNetV2)         │   │
│   │  Classes: 22 diseases                          │   │
│   │  Accuracy: 85-95%                              │   │
│   └─────────────────────────────────────────────────┘   │
└────────────┬──────────────────────────────────────────┘
             │ (Disease Detection Response)
             ▼
┌─────────────────────────────────────────────────────────┐
│           PostgreSQL DATABASE                           │
│   - disease_predictions (stores results)               │
│   - crop_health_history (tracks over time)             │
│   - disease_reference (22 diseases + treatments)       │
└─────────────────────────────────────────────────────────┘
```

---

## ⚠️ Common Issues & Fixes

### **Issue 1: "Module not found: tensorflow"**
```
ModuleNotFoundError: No module named 'tensorflow'
```
**Fix:**
```bash
pip install tensorflow==2.15.0
```

### **Issue 2: "Connection refused" (Flask API not running)**
```
ConnectionError: Failed to connect to http://localhost:5000
```
**Fix:**
1. Check if Flask is running in Terminal 1
2. Start Flask: `python Backend/ML_API/app.py`

### **Issue 3: "Database connection failed"**
```
ERROR: FATAL: password authentication failed
```
**Fix:**
1. Check PostgreSQL is running
2. Verify credentials in `application.properties`
3. Create database: `createdb smartagri_db`

### **Issue 4: "File size exceeds 10MB"**
```
413 Request Entity Too Large
```
**Fix:**
1. Use smaller image file (< 10MB)
2. Or increase limit in `application.properties`

### **Issue 5: "Port already in use"**
```
Address already in use: 0.0.0.0:5000
```
**Fix:**
```bash
# Find process using port 5000
netstat -tuln | grep 5000

# Kill process (Linux/Mac)
lsof -i :5000 | grep LISTEN | awk '{print $2}' | xargs kill -9

# Kill process (Windows)
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

---

## 🎓 Testing with Real Images

### **Download Test Images**
You can use images from the dataset or your own:

1. **Tomato Leaf Blight**
   - Path: `Backend/ML_API/Crop Disease Detection Model/Tomato leaf blight/`
   - Choose any .jpg image

2. **Cassava Mosaic**
   - Path: `Backend/ML_API/Crop Disease Detection Model/Cassava mosaic/`

3. **Maize Leaf Blight**
   - Path: `Backend/ML_API/Crop Disease Detection Model/Maize leaf blight/`

### **Test with Frontend UI**
1. Go to http://localhost:5173
2. Navigate to "Disease Detection" section
3. Select crop type: "Tomato"
4. Click "Upload Image" → select test image
5. Click "Detect Disease"
6. View results with recommendations

---

## 📈 Performance Tips

### **For Faster Inference:**
1. **Use GPU acceleration** (if available):
   - Install: `pip install tensorflow[and-cuda]`
   
2. **Reduce image size** to 224×224 (already done automatically)

3. **Batch predictions** if processing multiple images

4. **Cache model** in memory (already done by Flask)

### **For Better Accuracy:**
1. Use **well-lit, clear images** of affected leaves
2. Include **whole plant context** when possible
3. **Upload multiple angles** if uncertain

---

## 🔐 Security Checklist

- [ ] Change default database password
- [ ] Use environment variables for API keys
- [ ] Enable HTTPS in production
- [ ] Add rate limiting to APIs
- [ ] Validate file uploads (type & size)
- [ ] Add authentication to sensitive endpoints
- [ ] Keep TensorFlow/dependencies updated

---

## 📞 Quick Reference

| Component | Port | Start Command | Status Endpoint |
|-----------|------|---------------|-----------------|
| Flask ML API | 5000 | `python app.py` | `/api/ml/health` |
| Spring Boot | 8080 | `mvn spring-boot:run` | `/actuator/health` |
| Frontend React | 5173 | `npm run dev` | Browser access |
| PostgreSQL | 5432 | (service running) | N/A |

---

## 🎯 Next Steps After Setup

1. ✅ Verify all 3 servers are running
2. ✅ Test detection with sample images
3. ✅ Check database for stored predictions
4. ✅ Monitor accuracy and response times
5. ✅ Deploy to production (Docker/Kubernetes)
6. ✅ Set up monitoring and logging
7. ✅ Train model on more data for better accuracy

---

## 📞 Support

**If anything fails:**
1. Check all 3 servers are running (look at all terminals)
2. Run test_api.py to verify Flask API
3. Check browser console for frontend errors
4. Check Spring Boot logs for backend errors
5. Ensure PostgreSQL database exists

**Test command:**
```bash
# Quick health check of everything
curl http://localhost:5000/api/ml/health && \
curl http://localhost:8080/actuator/health && \
echo "✅ All systems running!"
```

---

**Status:** ✅ Ready to Deploy
**Last Updated:** January 19, 2026
**Total Setup Time:** ~10-15 minutes (including dependencies)
