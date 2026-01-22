import os
import json
import numpy as np
from tensorflow.keras.preprocessing.image import load_img, img_to_array
from tensorflow.keras.models import load_model

# Load model
model = load_model('new_9diseases_model.keras')

# Load class names
with open('new_9diseases_classes.json', 'r') as f:
    class_names = json.load(f)

def test_single_image(image_path):
    """Test model on a single image"""
    img = load_img(image_path, target_size=(224, 224))
    img_array = img_to_array(img) / 255.0
    img_array = np.expand_dims(img_array, axis=0)
    
    prediction = model.predict(img_array)
    predicted_class = np.argmax(prediction, axis=1)[0]
    confidence = prediction[0][predicted_class]
    
    return class_names[str(predicted_class)], float(confidence)

if __name__ == "__main__":
    # Test with sample image
    test_image = "test_image.jpg"
    if os.path.exists(test_image):
        disease, confidence = test_single_image(test_image)
        print(f"Disease: {disease}")
        print(f"Confidence: {confidence:.2%}")
    else:
        print("Test image not found")
