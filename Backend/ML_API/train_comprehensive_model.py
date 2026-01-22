import os
import json
import numpy as np
from pathlib import Path
import tensorflow as tf
from tensorflow import keras
from sklearn.model_selection import train_test_split
from tensorflow.keras.preprocessing.image import ImageDataGenerator

def train_comprehensive_model(dataset_dir='dataset', output_dir='models'):
    """Train comprehensive model with advanced techniques"""
    
    print("Building comprehensive training pipeline...")
    
    # Data augmentation
    train_datagen = ImageDataGenerator(
        rescale=1./255,
        rotation_range=20,
        width_shift_range=0.2,
        height_shift_range=0.2,
        zoom_range=0.2,
        horizontal_flip=True,
        fill_mode='nearest'
    )
    
    test_datagen = ImageDataGenerator(rescale=1./255)
    
    print("Loading and processing images...")
    
    # Load images
    images = []
    labels = []
    class_names = []
    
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
                    print(f"Error: {img_path}: {e}")
    
    if len(images) == 0:
        print("❌ No images found")
        return
    
    X = np.array(images)
    y = np.array(labels)
    
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )
    
    # Build model with ResNet50
    print("Building ResNet50-based model...")
    base_model = keras.applications.ResNet50(
        input_shape=(224, 224, 3),
        include_top=False,
        weights='imagenet'
    )
    base_model.trainable = False
    
    model = keras.Sequential([
        base_model,
        keras.layers.GlobalAveragePooling2D(),
        keras.layers.Dense(512, activation='relu'),
        keras.layers.BatchNormalization(),
        keras.layers.Dropout(0.5),
        keras.layers.Dense(256, activation='relu'),
        keras.layers.BatchNormalization(),
        keras.layers.Dropout(0.3),
        keras.layers.Dense(len(class_names), activation='softmax')
    ])
    
    model.compile(
        optimizer=keras.optimizers.Adam(learning_rate=0.0001),
        loss='sparse_categorical_crossentropy',
        metrics=['accuracy']
    )
    
    print("Training model...")
    history = model.fit(
        X_train, y_train,
        epochs=50,
        batch_size=16,
        validation_data=(X_test, y_test),
        verbose=1,
        callbacks=[
            keras.callbacks.EarlyStopping(monitor='val_loss', patience=10, restore_best_weights=True),
            keras.callbacks.ReduceLROnPlateau(monitor='val_loss', factor=0.5, patience=5, min_lr=1e-7)
        ]
    )
    
    # Save
    os.makedirs(output_dir, exist_ok=True)
    model_path = os.path.join(output_dir, 'comprehensive_model.keras')
    model.save(model_path)
    
    class_path = os.path.join(output_dir, 'comprehensive_classes.json')
    with open(class_path, 'w') as f:
        json.dump(class_names, f)
    
    test_loss, test_acc = model.evaluate(X_test, y_test, verbose=0)
    print(f"✅ Model saved. Test accuracy: {test_acc:.2%}")

if __name__ == "__main__":
    train_comprehensive_model()
