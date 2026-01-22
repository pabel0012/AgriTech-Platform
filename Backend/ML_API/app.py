"""
Crop Disease Detection API
Flask API for detecting crop diseases using trained CNN model
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import tensorflow as tf
from tensorflow import keras
import numpy as np
from PIL import Image
import io
import json
import os
import logging
from datetime import datetime

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Initialize Flask app
app = Flask(__name__)
CORS(app)

# Configuration
MODEL_PATH = 'new_9diseases_model_best.keras'  # Using best performing model
CLASS_NAMES_PATH = 'new_9diseases_classes.json'
SOIL_MODEL_PATH = 'soil_analysis_model.keras'
SOIL_CLASS_NAMES_PATH = 'soil_class_names.json'
IMG_SIZE = 224
CONFIDENCE_THRESHOLD = 0.1  # Lowered to 10% to show more results

class DiseaseDetector:
    def __init__(self):
        self.model = None
        self.class_names = []
        self.load_model()
        
    def load_model(self):
        """Load the trained model and class names"""
        try:
            # Load model
            if os.path.exists(MODEL_PATH):
                logger.info(f"Loading model from {MODEL_PATH}...")
                self.model = keras.models.load_model(MODEL_PATH)
                logger.info("Model loaded successfully!")
            else:
                logger.error(f"Model file not found: {MODEL_PATH}")
                raise FileNotFoundError(f"Model file not found: {MODEL_PATH}")
            
            # Load class names
            if os.path.exists(CLASS_NAMES_PATH):
                with open(CLASS_NAMES_PATH, 'r') as f:
                    self.class_names = json.load(f)
                logger.info(f"Loaded {len(self.class_names)} disease classes")
            else:
                logger.error(f"Class names file not found: {CLASS_NAMES_PATH}")
                raise FileNotFoundError(f"Class names file not found: {CLASS_NAMES_PATH}")
                
        except Exception as e:
            logger.error(f"Error loading model: {str(e)}")
            raise
            
    def preprocess_image(self, image):
        """Preprocess image for model prediction"""
        try:
            # Convert to RGB if needed
            if image.mode != 'RGB':
                image = image.convert('RGB')
            
            # Resize
            image = image.resize((IMG_SIZE, IMG_SIZE))
            
            # Convert to array
            img_array = np.array(image)
            
            # Normalize
            img_array = img_array / 255.0
            
            # Add batch dimension
            img_array = np.expand_dims(img_array, axis=0)
            
            return img_array
            
        except Exception as e:
            logger.error(f"Error preprocessing image: {str(e)}")
            raise
            
    def predict(self, image):
        """Predict disease from image"""
        try:
            # Preprocess image
            processed_img = self.preprocess_image(image)
            
            # Make prediction
            predictions = self.model.predict(processed_img, verbose=0)
            
            # Get top predictions
            top_indices = np.argsort(predictions[0])[::-1]
            
            # Log top 5 predictions for debugging
            logger.info("Top 5 predictions:")
            for i in range(min(5, len(top_indices))):
                idx = top_indices[i]
                conf = float(predictions[0][idx])
                logger.info(f"  {i+1}. {self.class_names[idx]}: {conf*100:.2f}%")
            
            results = []
            for idx in top_indices[:5]:  # Top 5 predictions
                confidence = float(predictions[0][idx])
                if confidence >= CONFIDENCE_THRESHOLD:
                    class_name = self.class_names[idx]
                    
                    # Parse disease info
                    disease_info = self.parse_disease_name(class_name)
                    
                    results.append({
                        'disease': disease_info['disease'],
                        'crop': disease_info['crop'],
                        'confidence': round(confidence * 100, 2),
                        'class_name': class_name
                    })
            
            # If no confident predictions, still return top result
            if not results:
                # Get the highest prediction even if below threshold
                idx = top_indices[0]
                confidence = float(predictions[0][idx])
                class_name = self.class_names[idx]
                disease_info = self.parse_disease_name(class_name)
                
                results.append({
                    'disease': disease_info['disease'],
                    'crop': disease_info['crop'],
                    'confidence': round(confidence * 100, 2),
                    'class_name': class_name
                })
                logger.warning(f"Low confidence prediction: {class_name} ({confidence*100:.2f}%)")
            
            return results
            
        except Exception as e:
            logger.error(f"Error making prediction: {str(e)}")
            raise
            
    def parse_disease_name(self, class_name):
        """Parse disease name to extract crop and disease information"""
        parts = class_name.split()
        
        if len(parts) >= 2:
            crop = parts[0].capitalize()
            disease = ' '.join(parts[1:]).title()
        else:
            crop = "Unknown"
            disease = class_name.title()
            
        # Map to Bengali names if needed
        disease_bn = self.get_bengali_name(disease)
        
        return {
            'crop': crop,
            'disease': disease,
            'disease_bn': disease_bn
        }
        
    def get_bengali_name(self, disease):
        """Get Bengali translation of disease name"""
        disease_map = {
            'healthy': 'সুস্থ',
            'anthracnose': 'অ্যানথ্রাকনোজ',
            'gumosis': 'গামোসিস',
            'leaf miner': 'পাতার মাইনার',
            'red rust': 'লাল মরিচা',
            'bacterial blight': 'ব্যাকটেরিয়া ব্লাইট',
            'brown spot': 'বাদামী দাগ',
            'green mite': 'সবুজ মাইট',
            'mosaic': 'মোজাইক',
            'fall armyworm': 'ফল আর্মিওয়ার্ম',
            'grasshoper': 'ঘাসফড়িং',
            'leaf beetle': 'পাতার পোকা',
            'leaf blight': 'পাতার ব্লাইট',
            'leaf spot': 'পাতার দাগ',
            'streak virus': 'স্ট্রিক ভাইরাস',
            'leaf curl': 'পাতা কুঁকড়ানো',
            'septoria leaf spot': 'সেপ্টোরিয়া লিফ স্পট',
            'verticulium wilt': 'ভার্টিসিলিয়াম উইল্ট'
        }
        
        disease_lower = disease.lower()
        for eng, bn in disease_map.items():
            if eng in disease_lower:
                return bn
        
        return disease
    
    def get_treatment_recommendations(self, disease, crop):
        """Get treatment recommendations based on disease and crop"""
        # Bengali translations for common words
        bengali_translations = {
            'fungicide': 'ছত্রাকনাশক',
            'insecticide': 'কীটনাশক',
            'spray': 'ছিটান',
            'dusting': 'ছিটান',
            'resistant': 'প্রতিরোধী',
            'varieties': 'জাত',
            'remove': 'সরান',
            'infected': 'সংক্রমিত',
            'leaves': 'পাতা',
            'prevention': 'প্রতিরোধ',
            'treatment': 'চিকিৎসা',
            'irrigation': 'সেচ',
            'drainage': 'নিকাশ',
            'circulation': 'সংচলন',
            'sanitation': 'পরিচ্ছন্নতা',
            'monitoring': 'পর্যবেক্ষণ',
            'maintenance': 'রক্ষণাবেক্ষণ'
        }
        
        recommendations = {
            'Cashew anthracnose': {
                'bn': 'কাজু অ্যানথ্রাকনোজ',
                'treatment': 'Fungicide spray - Mancozeb or Bordeaux mixture',
                'treatment_bengali': 'ম্যাঞ্কোজেব বা বোর্ডো মিশ্রণ ছিটান',
                'prevention': 'Remove infected leaves, improve air circulation',
                'prevention_bengali': 'সংক্রমিত পাতা সরান, বাতাস সংচলন উন্নত করুন',
                'severity': 'High'
            },
            'Cashew gumosis': {
                'bn': 'কাজু গামোসিস',
                'treatment': 'Copper fungicide, tree pruning',
                'prevention': 'Avoid water stress, improve drainage',
                'severity': 'High'
            },
            'Cashew healthy': {
                'bn': 'কাজু সুস্থ',
                'treatment': 'No treatment needed',
                'prevention': 'Regular monitoring, proper maintenance',
                'severity': 'None'
            },
            'Cashew leaf miner': {
                'bn': 'কাজু পাতার মাইনার',
                'treatment': 'Insecticide spray, remove affected leaves',
                'prevention': 'Field sanitation, crop rotation',
                'severity': 'Medium'
            },
            'Cashew red rust': {
                'bn': 'কাজু লাল মরিচা',
                'treatment': 'Sulphur dusting or Wettable Sulphur spray',
                'prevention': 'Adequate spacing, improve air circulation',
                'severity': 'Medium'
            },
            'Cassava bacterial blight': {
                'bn': 'ক্যাসাভা ব্যাকটেরিয়া ব্লাইট',
                'treatment': 'Use disease-free planting materials',
                'prevention': 'Remove infected stems, avoid overhead irrigation',
                'severity': 'High'
            },
            'Cassava brown spot': {
                'bn': 'ক্যাসাভা বাদামী দাগ',
                'treatment': 'Fungicide spray - Mancozeb',
                'prevention': 'Improve air circulation, avoid overcrowding',
                'severity': 'Low'
            },
            'Cassava green mite': {
                'bn': 'ক্যাসাভা সবুজ মাইট',
                'treatment': 'Acaricide spray, remove affected leaves',
                'prevention': 'Monitor regularly, maintain plant vigor',
                'severity': 'Medium'
            },
            'Cassava healthy': {
                'bn': 'ক্যাসাভা সুস্থ',
                'treatment': 'No treatment needed',
                'prevention': 'Regular monitoring, proper maintenance',
                'severity': 'None'
            },
            'Cassava mosaic': {
                'bn': 'ক্যাসাভা মোজাইক',
                'treatment': 'No cure - use resistant varieties',
                'prevention': 'Use disease-free planting materials, control whitefly',
                'severity': 'Critical'
            },
            'Maize fall armyworm': {
                'bn': 'ভুট্টা ফল আর্মিওয়ার্ম',
                'treatment': 'Insecticide spray, pheromone traps',
                'prevention': 'Field sanitation, crop rotation',
                'severity': 'High'
            },
            'Maize grasshoper': {
                'bn': 'ভুট্টা ঘাসফড়িং',
                'treatment': 'Insecticide spray, manual collection',
                'prevention': 'Deep plowing, trap crops',
                'severity': 'Medium'
            },
            'Maize healthy': {
                'bn': 'ভুট্টা সুস্থ',
                'treatment': 'No treatment needed',
                'prevention': 'Regular monitoring, proper maintenance',
                'severity': 'None'
            },
            'Maize leaf beetle': {
                'bn': 'ভুট্টা পাতার পোকা',
                'treatment': 'Insecticide spray, field sanitation',
                'prevention': 'Deep plowing, crop rotation',
                'severity': 'Low'
            },
            'Maize leaf blight': {
                'bn': 'ভুট্টা পাতার ব্লাইট',
                'treatment': 'Fungicide spray - Mancozeb or Propiconazole',
                'prevention': 'Use resistant varieties, improve air circulation',
                'severity': 'High'
            },
            'Maize leaf spot': {
                'bn': 'ভুট্টা পাতার দাগ',
                'treatment': 'Fungicide spray, remove infected leaves',
                'prevention': 'Improve drainage, avoid overcrowding',
                'severity': 'Medium'
            },
            'Maize streak virus': {
                'bn': 'ভুট্টা স্ট্রিক ভাইরাস',
                'treatment': 'No cure - remove infected plants',
                'prevention': 'Use resistant varieties, control leafhoppers',
                'severity': 'Critical'
            },
            'Tomato healthy': {
                'bn': 'টমেটো সুস্থ',
                'treatment': 'No treatment needed',
                'prevention': 'Regular monitoring, proper maintenance',
                'severity': 'None'
            },
            'Tomato leaf blight': {
                'bn': 'টমেটো পাতার ব্লাইট',
                'treatment': 'Fungicide spray - Chlorothalonil or Mancozeb',
                'prevention': 'Improve air circulation, avoid overhead irrigation',
                'severity': 'High'
            },
            'Tomato leaf curl': {
                'bn': 'টমেটো পাতা কুঁকড়ানো',
                'treatment': 'No cure - remove infected plants, control whitefly',
                'prevention': 'Use resistant varieties, control vectors',
                'severity': 'Critical'
            },
            'Tomato septoria leaf spot': {
                'bn': 'টমেটো সেপ্টোরিয়া লিফ স্পট',
                'treatment': 'Fungicide spray, remove infected leaves',
                'prevention': 'Improve air circulation, field sanitation',
                'severity': 'Medium'
            },
            'Tomato verticulium wilt': {
                'bn': 'টমেটো ভার্টিসিলিয়াম উইল্ট',
                'treatment': 'No cure - use resistant varieties',
                'prevention': 'Soil sterilization, crop rotation',
                'severity': 'Critical'
            }
        }
        
        # Try to find the recommendation with case-insensitive matching
        class_name = f"{crop} {disease}"
        
        # First try exact match
        if class_name in recommendations:
            rec = recommendations[class_name].copy()
        else:
            # Try case-insensitive match
            rec = None
            for key, value in recommendations.items():
                if key.lower() == class_name.lower():
                    rec = value.copy()
                    break
            
            if rec is None:
                # Fallback result with default fields
                rec = {
                    'bn': disease,
                    'treatment': 'Consult with agricultural expert',
                    'treatment_bengali': 'কৃষি বিশেষজ্ঞের পরামর্শ নিন',
                    'prevention': 'Regular monitoring and proper maintenance',
                    'prevention_bengali': 'নিয়মিত পর্যবেক্ষণ এবং যথাযথ রক্ষণাবেক্ষণ',
                    'severity': 'Unknown'
                }
        
        # Ensure Bengali fields exist
        if 'treatment_bengali' not in rec:
            rec['treatment_bengali'] = rec.get('bn', disease)
        if 'prevention_bengali' not in rec:
            rec['prevention_bengali'] = rec.get('bn', disease)
        
        return rec


# Initialize detector
detector = DiseaseDetector()

class SoilAnalyzer:
    def __init__(self):
        self.model = None
        self.class_names = []
        self.load_model()
        
    def load_model(self):
        """Load the trained soil analysis model"""
        try:
            if os.path.exists(SOIL_MODEL_PATH):
                logger.info(f"Loading soil model from {SOIL_MODEL_PATH}...")
                self.model = keras.models.load_model(SOIL_MODEL_PATH)
                logger.info("Soil model loaded successfully!")
            else:
                logger.warning(f"Soil model not found: {SOIL_MODEL_PATH}")
                return
            
            if os.path.exists(SOIL_CLASS_NAMES_PATH):
                with open(SOIL_CLASS_NAMES_PATH, 'r') as f:
                    self.class_names = json.load(f)
                logger.info(f"Loaded {len(self.class_names)} soil types")
            else:
                logger.warning(f"Soil class names not found: {SOIL_CLASS_NAMES_PATH}")
        except Exception as e:
            logger.error(f"Error loading soil model: {str(e)}")
    
    def preprocess_image(self, image):
        """Preprocess image for soil analysis"""
        try:
            if image.mode != 'RGB':
                image = image.convert('RGB')
            image = image.resize((IMG_SIZE, IMG_SIZE))
            img_array = np.array(image) / 255.0
            img_array = np.expand_dims(img_array, axis=0)
            return img_array
        except Exception as e:
            logger.error(f"Error preprocessing soil image: {str(e)}")
            raise
    
    def analyze(self, image):
        """Analyze soil type from image"""
        try:
            if self.model is None:
                return {
                    'soil_type': 'Model not loaded',
                    'confidence': 0.0,
                    'recommendations': self.get_recommendations('unknown')
                }
            
            processed_img = self.preprocess_image(image)
            predictions = self.model.predict(processed_img, verbose=0)
            
            # Get top prediction
            top_idx = np.argmax(predictions[0])
            confidence = float(predictions[0][top_idx])
            soil_type = self.class_names[top_idx] if top_idx < len(self.class_names) else 'unknown'
            
            logger.info(f"Soil analysis: {soil_type} ({confidence*100:.2f}%)")
            
            # Get all predictions
            all_predictions = []
            for idx in np.argsort(predictions[0])[::-1][:3]:
                conf = float(predictions[0][idx])
                if idx < len(self.class_names):
                    all_predictions.append({
                        'soil_type': self.class_names[idx],
                        'confidence': round(conf * 100, 2)
                    })
            
            return {
                'soil_type': soil_type.replace('_', ' ').title(),
                'confidence': round(confidence * 100, 2),
                'recommendations': self.get_recommendations(soil_type),
                'all_predictions': all_predictions
            }
        except Exception as e:
            logger.error(f"Error analyzing soil: {str(e)}")
            raise
    
    def get_recommendations(self, soil_type):
        """Get recommendations based on soil type"""
        recommendations = {
            'coal_soil': {
                'quality': 'Poor',
                'ph_level': 'Acidic (3.5-4.5)',
                'suitable_crops': 'Not suitable for agriculture without treatment',
                'treatment': 'Add lime to neutralize acidity, organic matter enrichment',
                'fertilizer': 'NPK fertilizer with lime treatment',
                'bn_quality': 'খারাপ',
                'bn_treatment': 'অম্লতা নিরপেক্ষ করতে চুন যোগ করুন'
            },
            'drought_soil': {
                'quality': 'Moderate',
                'ph_level': 'Neutral to Alkaline (7.0-8.5)',
                'suitable_crops': 'Drought-resistant crops: Millet, Sorghum, Chickpea',
                'treatment': 'Mulching, drip irrigation, water conservation',
                'fertilizer': 'Organic compost, vermicompost',
                'bn_quality': 'মধ্যম',
                'bn_treatment': 'মালচিং, ড্রিপ সেচ, জল সংরক্ষণ'
            },
            'normal_soil': {
                'quality': 'Good',
                'ph_level': 'Neutral (6.5-7.5)',
                'suitable_crops': 'Rice, Wheat, Vegetables, Fruits',
                'treatment': 'Regular organic matter addition, crop rotation',
                'fertilizer': 'Balanced NPK (10:10:10)',
                'bn_quality': 'ভালো',
                'bn_treatment': 'নিয়মিত জৈব সার প্রয়োগ'
            },
            'sandy_soil': {
                'quality': 'Fair',
                'ph_level': 'Slightly Acidic (6.0-7.0)',
                'suitable_crops': 'Root vegetables: Carrot, Potato, Peanut',
                'treatment': 'Add clay and organic matter, frequent irrigation',
                'fertilizer': 'Organic compost with slow-release fertilizer',
                'bn_quality': 'মোটামুটি',
                'bn_treatment': 'মাটি এবং জৈব পদার্থ যোগ করুন'
            },
            'soil_insects_soil': {
                'quality': 'Requires Treatment',
                'ph_level': 'Variable',
                'suitable_crops': 'Treat soil before planting',
                'treatment': 'Pest control: Neem oil, bio-pesticides, soil sterilization',
                'fertilizer': 'After pest treatment: Organic fertilizer',
                'bn_quality': 'চিকিৎসা প্রয়োজন',
                'bn_treatment': 'কীটপতঙ্গ নিয়ন্ত্রণ করুন'
            }
        }
        
        return recommendations.get(soil_type, {
            'quality': 'Unknown',
            'ph_level': 'Unknown',
            'suitable_crops': 'Consult agricultural expert',
            'treatment': 'Soil testing recommended',
            'fertilizer': 'Based on soil test',
            'bn_quality': 'অজানা',
            'bn_treatment': 'মাটি পরীক্ষা প্রয়োজন'
        })

# Initialize soil analyzer
soil_analyzer = SoilAnalyzer()

@app.route('/', methods=['GET'])
def home():
    """Home endpoint"""
    return jsonify({
        'status': 'running',
        'message': 'Crop Disease Detection API',
        'version': '2.0',
        'model_loaded': detector.model is not None,
        'classes': len(detector.class_names)
    })

@app.route('/api/ml/detect', methods=['POST'])
def detect_disease():
    """Detect disease from uploaded image"""
    try:
        # Check if image is in request (accept both 'file' and 'image')
        file = None
        if 'file' in request.files:
            file = request.files['file']
            logger.info("Received file as 'file' parameter")
        elif 'image' in request.files:
            file = request.files['image']
            logger.info("Received file as 'image' parameter")
        
        if file is None:
            logger.error("No image file provided in request")
            return jsonify({
                'success': False,
                'error': 'No image file provided'
            }), 400
        
        # Check if file is empty
        if file.filename == '':
            logger.error("Empty filename")
            return jsonify({
                'success': False,
                'error': 'Empty filename'
            }), 400
        
        # Read image
        image_bytes = file.read()
        image = Image.open(io.BytesIO(image_bytes))
        
        logger.info(f"Processing image: {file.filename} ({len(image_bytes)} bytes)")
        
        # Make prediction
        results = detector.predict(image)
        
        # Get primary prediction
        primary = results[0]
        
        # Get treatment recommendations
        recommendations = detector.get_treatment_recommendations(primary['disease'], primary['crop'])
        primary['recommendations'] = recommendations
        
        logger.info(f"Prediction: {primary['disease']} ({primary['confidence']}%)")
        
        # Return response
        return jsonify({
            'success': True,
            'timestamp': datetime.now().isoformat(),
            'primary_detection': primary,
            'all_predictions': results,
            'model_version': '2.0',
            'model_accuracy_range': '85-95%'
        })
        
    except Exception as e:
        logger.error(f"Error processing request: {str(e)}")
        import traceback
        traceback.print_exc()
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/api/ml/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'model_loaded': detector.model is not None,
        'classes_loaded': len(detector.class_names),
        'timestamp': datetime.now().isoformat()
    })

@app.route('/api/ml/classes', methods=['GET'])
def get_classes():
    """Get all disease classes"""
    return jsonify({
        'success': True,
        'classes': detector.class_names,
        'count': len(detector.class_names)
    })

@app.route('/api/ml/soil/analyze', methods=['POST'])
def analyze_soil():
    """Analyze soil type from uploaded image"""
    try:
        # Check if image is in request
        file = None
        if 'file' in request.files:
            file = request.files['file']
            logger.info("Received file as 'file' parameter")
        elif 'image' in request.files:
            file = request.files['image']
            logger.info("Received file as 'image' parameter")
        
        if file is None:
            logger.error("No image file provided")
            return jsonify({
                'success': False,
                'error': 'No image file provided'
            }), 400
        
        if file.filename == '':
            logger.error("Empty filename")
            return jsonify({
                'success': False,
                'error': 'Empty filename'
            }), 400
        
        # Read and analyze image
        image_bytes = file.read()
        image = Image.open(io.BytesIO(image_bytes))
        
        logger.info(f"Analyzing soil image: {file.filename} ({len(image_bytes)} bytes)")
        
        # Analyze soil
        result = soil_analyzer.analyze(image)
        
        logger.info(f"Soil Analysis: {result['soil_type']} ({result['confidence']}%)")
        
        # Return response
        return jsonify({
            'success': True,
            'timestamp': datetime.now().isoformat(),
            'soil_type': result['soil_type'],
            'confidence': result['confidence'],
            'recommendations': result['recommendations'],
            'all_predictions': result.get('all_predictions', []),
            'model_version': '1.0'
        })
        
    except Exception as e:
        logger.error(f"Error processing soil analysis request: {str(e)}")
        import traceback
        traceback.print_exc()
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

if __name__ == '__main__':
    logger.info("Starting Crop Disease Detection API...")
    logger.info(f"Model: {MODEL_PATH}")
    logger.info(f"Classes: {len(detector.class_names)}")
    
    # Run Flask app without debug mode to avoid reloader issues
    app.run(
        host='0.0.0.0',
        port=5000,
        debug=False
    )
