import os
import json
import numpy as np
from pathlib import Path
import tensorflow as tf
from tensorflow import keras
from sklearn.model_selection import train_test_split

def train_model(dataset_dir='dataset', output_dir='models'):
    """Train comprehensive crop disease detection model"""
    
    print("Loading dataset...")
    
    # Load images and labels
    images = []
    labels = []
    class_names = []
    
    # Get class directories
    for class_dir in sorted(os.listdir(dataset_dir)):
        class_path = os.path.join(dataset_dir, class_dir)
        if os.path.isdir(class_path):
            class_names.append(class_dir)
            class_idx = len(class_names) - 1
            
            for img_file in os.listdir(class_path):
                img_path = os.path.join(class_path, img_file)
                try:
                    img = keras.preprocessing.image.load_img(img_path, target_size=(224, 224))
                    img_array = keras.preprocessing.image.img_to_array(img) / 255.0
                    images.append(img_array)
                    labels.append(class_idx)
                except Exception as e:
                    print(f"Error loading {img_path}: {e}")
    
    if len(images) == 0:
        print("❌ No images found in dataset")
        return
    
    X = np.array(images)
    y = np.array(labels)
    
    print(f"Dataset loaded: {len(X)} images, {len(class_names)} classes")
    
    # Split dataset
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )
    
    # Build model
    print("Building model...")
    model = keras.Sequential([
        keras.layers.Conv2D(32, (3, 3), activation='relu', input_shape=(224, 224, 3)),
        keras.layers.MaxPooling2D((2, 2)),
        keras.layers.Conv2D(64, (3, 3), activation='relu'),
        keras.layers.MaxPooling2D((2, 2)),
        keras.layers.Conv2D(64, (3, 3), activation='relu'),
        keras.layers.Flatten(),
        keras.layers.Dense(64, activation='relu'),
        keras.layers.Dropout(0.5),
        keras.layers.Dense(len(class_names), activation='softmax')
    ])
    
    model.compile(
        optimizer='adam',
        loss='sparse_categorical_crossentropy',
        metrics=['accuracy']
    )
    
    # Train model
    print("Training model...")
    history = model.fit(
        X_train, y_train,
        epochs=20,
        batch_size=32,
        validation_data=(X_test, y_test),
        verbose=1
    )
    
    # Save model
    os.makedirs(output_dir, exist_ok=True)
    model_path = os.path.join(output_dir, 'train_model.keras')
    model.save(model_path)
    print(f"✅ Model saved to {model_path}")
    
    # Save class names
    class_names_path = os.path.join(output_dir, 'train_model_classes.json')
    with open(class_names_path, 'w') as f:
        json.dump(class_names, f)
    
    # Evaluate
    test_loss, test_acc = model.evaluate(X_test, y_test, verbose=0)
    print(f"✅ Test accuracy: {test_acc:.2%}")
    
    return model, class_names

if __name__ == "__main__":
    train_model()
