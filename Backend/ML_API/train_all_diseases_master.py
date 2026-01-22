import os
import json
import numpy as np
from pathlib import Path
import tensorflow as tf
from tensorflow import keras
from sklearn.model_selection import train_test_split

DISEASES = [
    'Healthy',
    'Leaf Blight',
    'Leaf Spot',
    'Powdery Mildew',
    'Rust',
    'Septoria Leaf Blotch',
    'Early Blight',
    'Late Blight',
    'Fusarium Wilt'
]

def train_all_diseases_master(dataset_dir='dataset', output_dir='models'):
    """Train master model for all crop diseases"""
    
    print("Loading dataset for all diseases...")
    
    images = []
    labels = []
    
    for disease_idx, disease in enumerate(DISEASES):
        disease_path = os.path.join(dataset_dir, disease)
        if os.path.isdir(disease_path):
            print(f"Loading {disease}...")
            for img_file in os.listdir(disease_path):
                img_path = os.path.join(disease_path, img_file)
                try:
                    img = keras.preprocessing.image.load_img(img_path, target_size=(224, 224))
                    img_array = keras.preprocessing.image.img_to_array(img) / 255.0
                    images.append(img_array)
                    labels.append(disease_idx)
                except Exception as e:
                    print(f"Error loading {img_path}: {e}")
    
    if len(images) == 0:
        print("❌ No images found")
        return
    
    X = np.array(images)
    y = np.array(labels)
    
    print(f"Dataset: {len(X)} images, {len(DISEASES)} diseases")
    
    # Split
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )
    
    # Build model
    print("Building model...")
    base_model = keras.applications.MobileNetV2(
        input_shape=(224, 224, 3),
        include_top=False,
        weights='imagenet'
    )
    base_model.trainable = False
    
    model = keras.Sequential([
        base_model,
        keras.layers.GlobalAveragePooling2D(),
        keras.layers.Dense(256, activation='relu'),
        keras.layers.Dropout(0.5),
        keras.layers.Dense(len(DISEASES), activation='softmax')
    ])
    
    model.compile(
        optimizer=keras.optimizers.Adam(learning_rate=0.001),
        loss='sparse_categorical_crossentropy',
        metrics=['accuracy']
    )
    
    # Train
    print("Training model...")
    history = model.fit(
        X_train, y_train,
        epochs=30,
        batch_size=32,
        validation_data=(X_test, y_test),
        verbose=1,
        callbacks=[
            keras.callbacks.EarlyStopping(monitor='val_loss', patience=5, restore_best_weights=True)
        ]
    )
    
    # Save
    os.makedirs(output_dir, exist_ok=True)
    model_path = os.path.join(output_dir, 'all_diseases_master_model.keras')
    model.save(model_path)
    
    class_path = os.path.join(output_dir, 'all_diseases_classes.json')
    with open(class_path, 'w') as f:
        json.dump(DISEASES, f)
    
    test_loss, test_acc = model.evaluate(X_test, y_test, verbose=0)
    print(f"✅ Model saved. Test accuracy: {test_acc:.2%}")

if __name__ == "__main__":
    train_all_diseases_master()
