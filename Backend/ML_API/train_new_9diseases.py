#!/usr/bin/env python3
"""
Train New 9-Disease Detection Model
Separate from existing 22 diseases
"""

import os
import numpy as np
import tensorflow as tf
from tensorflow import keras
from pathlib import Path
import json
from datetime import datetime
import matplotlib.pyplot as plt

# Configuration
IMG_SIZE = 224
BATCH_SIZE = 16
EPOCHS = 100
LEARNING_RATE = 0.001
BASE_PATH = Path("Crop Disease Detection Model")

# New 9 diseases to train separately
NEW_DISEASES = [
    "Cucumber powdery mildew",
    "Rice blast",
    "Wheat rust",
    "Powdery mildew",
    "Healthy leaves",
    "Downy mildew",
    "Potato healthy",
    "Potato Late blight",
    "Potato Early blight"
]

def get_new_diseases_data():
    """Load new 9 diseases data"""
    image_paths = []
    labels = []
    class_image_counts = {}
    total_images = 0
    
    print("\n" + "="*70)
    print("LOADING NEW 9-DISEASE DATASETS")
    print("="*70)
    
    for class_idx, disease_name in enumerate(NEW_DISEASES):
        disease_path = BASE_PATH / disease_name
        
        print(f"[{class_idx + 1:2d}/{len(NEW_DISEASES):2d}] Scanning: {disease_name:<40}", end=' ')
        
        if not disease_path.exists():
            print("⚠ NOT FOUND")
            class_image_counts[disease_name] = 0
            continue
        
        class_images = 0
        for img_name in os.listdir(disease_path):
            img_path = os.path.join(disease_path, img_name)
            if img_name.lower().endswith(('.png', '.jpg', '.jpeg', '.bmp', '.tiff', '.webp')):
                image_paths.append(img_path)
                labels.append(class_idx)
                class_images += 1
        
        class_image_counts[disease_name] = class_images
        total_images += class_images
        print(f"✓ {class_images} images")
    
    print("\n" + "-"*70)
    print("DATASET SUMMARY:")
    print("-"*70)
    print(f"\nTotal images found: {total_images}")
    print(f"Number of new classes: {len(NEW_DISEASES)}")
    
    print("\nClass Distribution:")
    for disease_name in NEW_DISEASES:
        count = class_image_counts.get(disease_name, 0)
        bar = "█" * (count // 20) if count > 0 else "─"
        print(f"  {disease_name:<40} {bar:<25} {count:5d}")
    
    print("\n" + "="*70)
    
    if total_images == 0:
        print("\n✗ ERROR: No images found!")
        return None, None
    
    return np.array(image_paths), np.array(labels)

def load_image(path, label, num_classes=9):
    """Load and preprocess image"""
    image = tf.io.read_file(path)
    image = tf.image.decode_jpeg(image, channels=3)
    image = tf.image.resize(image, (IMG_SIZE, IMG_SIZE))
    image = image / 255.0
    label = tf.one_hot(label, num_classes)
    return image, label

def create_model(num_classes=9):
    """Create CNN model for 9 new diseases"""
    print("\n" + "="*70)
    print("Creating Model Architecture for 9 Diseases")
    print("="*70)
    
    model = keras.Sequential([
        keras.layers.Input(shape=(IMG_SIZE, IMG_SIZE, 3)),
        
        # Data Augmentation
        keras.layers.RandomFlip("horizontal"),
        keras.layers.RandomRotation(0.2),
        keras.layers.RandomZoom(0.2),
        keras.layers.RandomBrightness(0.2),
        keras.layers.RandomContrast(0.2),
        keras.layers.Rescaling(1./255.0),
        
        # Block 1
        keras.layers.Conv2D(32, (3, 3), padding='same', activation='relu'),
        keras.layers.BatchNormalization(),
        keras.layers.Conv2D(32, (3, 3), padding='same', activation='relu'),
        keras.layers.BatchNormalization(),
        keras.layers.MaxPooling2D((2, 2)),
        keras.layers.Dropout(0.25),
        
        # Block 2
        keras.layers.Conv2D(64, (3, 3), padding='same', activation='relu'),
        keras.layers.BatchNormalization(),
        keras.layers.Conv2D(64, (3, 3), padding='same', activation='relu'),
        keras.layers.BatchNormalization(),
        keras.layers.MaxPooling2D((2, 2)),
        keras.layers.Dropout(0.25),
        
        # Block 3
        keras.layers.Conv2D(128, (3, 3), padding='same', activation='relu'),
        keras.layers.BatchNormalization(),
        keras.layers.Conv2D(128, (3, 3), padding='same', activation='relu'),
        keras.layers.BatchNormalization(),
        keras.layers.MaxPooling2D((2, 2)),
        keras.layers.Dropout(0.25),
        
        # Block 4
        keras.layers.Conv2D(256, (3, 3), padding='same', activation='relu'),
        keras.layers.BatchNormalization(),
        keras.layers.Conv2D(256, (3, 3), padding='same', activation='relu'),
        keras.layers.BatchNormalization(),
        keras.layers.MaxPooling2D((2, 2)),
        keras.layers.Dropout(0.25),
        
        # Global Pooling
        keras.layers.GlobalAveragePooling2D(),
        
        # Dense Layers
        keras.layers.Dense(512, activation='relu'),
        keras.layers.BatchNormalization(),
        keras.layers.Dropout(0.4),
        keras.layers.Dense(256, activation='relu'),
        keras.layers.BatchNormalization(),
        keras.layers.Dropout(0.3),
        keras.layers.Dense(num_classes, activation='softmax')
    ])
    
    model.compile(
        optimizer=keras.optimizers.Adam(learning_rate=LEARNING_RATE),
        loss='categorical_crossentropy',
        metrics=['accuracy', keras.metrics.TopKCategoricalAccuracy(k=3, name='top_3_accuracy')]
    )
    
    return model

def train_new_diseases():
    """Main training function"""
    print("\n" + "="*70)
    print("NEW 9-DISEASE DETECTION MODEL TRAINING")
    print("="*70)
    
    # Load data
    image_paths, labels = get_new_diseases_data()
    
    if image_paths is None:
        return
    
    num_classes = len(NEW_DISEASES)
    
    # Create dataset
    dataset = tf.data.Dataset.from_tensor_slices((image_paths, labels))
    dataset = dataset.shuffle(buffer_size=max(len(image_paths), 1000))
    dataset = dataset.map(
        lambda path, label: load_image(path, label, num_classes),
        num_parallel_calls=tf.data.AUTOTUNE
    )
    dataset = dataset.ignore_errors()
    dataset = dataset.batch(BATCH_SIZE)
    dataset = dataset.prefetch(tf.data.AUTOTUNE)
    
    # Split into train/val
    total_images_for_split = len(image_paths)
    train_size = int(total_images_for_split * 0.8)
    val_size = total_images_for_split - train_size
    
    train_dataset = dataset.take(train_size // BATCH_SIZE + 1)
    val_dataset = dataset.skip(train_size // BATCH_SIZE + 1)
    
    # Create model
    model = create_model(num_classes)
    
    print("\nModel Summary:")
    print(f"  Total parameters: {model.count_params():,}")
    print(f"  Trainable parameters: {sum([tf.size(w).numpy() for w in model.trainable_weights]):,}")
    
    print("\n" + "="*70)
    print("TRAINING CONFIGURATION")
    print("="*70)
    print(f"  Image Size: {IMG_SIZE}×{IMG_SIZE}")
    print(f"  Batch Size: {BATCH_SIZE}")
    print(f"  Epochs: {EPOCHS}")
    print(f"  Learning Rate: {LEARNING_RATE}")
    print(f"  Total images: {total_images_for_split}")
    print(f"  Training images: {train_size}")
    print(f"  Validation images: {val_size}")
    print("="*70 + "\n")
    
    # Callbacks
    callbacks = [
        keras.callbacks.EarlyStopping(
            monitor='val_loss',
            patience=15,
            restore_best_weights=True,
            verbose=1
        ),
        keras.callbacks.ReduceLROnPlateau(
            monitor='val_loss',
            factor=0.5,
            patience=7,
            min_lr=1e-7,
            verbose=1
        ),
        keras.callbacks.ModelCheckpoint(
            'new_9diseases_model_best.keras',
            monitor='val_accuracy',
            save_best_only=True,
            verbose=0
        )
    ]
    
    # Train
    history = model.fit(
        train_dataset,
        validation_data=val_dataset,
        epochs=EPOCHS,
        callbacks=callbacks,
        verbose=1
    )
    
    # Save model
    model.save('new_9diseases_model.keras')
    print("\n✓ Model saved: new_9diseases_model.keras")
    
    # Save class mapping
    class_mapping = {idx: disease for idx, disease in enumerate(NEW_DISEASES)}
    with open('new_9diseases_classes.json', 'w') as f:
        json.dump(class_mapping, f, indent=2)
    print("✓ Classes saved: new_9diseases_classes.json")
    
    # Save training history
    with open('new_9diseases_training_history.json', 'w') as f:
        json.dump({
            'loss': [float(x) for x in history.history['loss']],
            'accuracy': [float(x) for x in history.history['accuracy']],
            'val_loss': [float(x) for x in history.history['val_loss']],
            'val_accuracy': [float(x) for x in history.history['val_accuracy']]
        }, f, indent=2)
    print("✓ History saved: new_9diseases_training_history.json")
    
    # Generate training visualization
    try:
        fig, axes = plt.subplots(1, 2, figsize=(12, 4))
        
        axes[0].plot(history.history['loss'], label='Training Loss')
        axes[0].plot(history.history['val_loss'], label='Validation Loss')
        axes[0].set_title('Model Loss')
        axes[0].set_xlabel('Epoch')
        axes[0].set_ylabel('Loss')
        axes[0].legend()
        axes[0].grid(True)
        
        axes[1].plot(history.history['accuracy'], label='Training Accuracy')
        axes[1].plot(history.history['val_accuracy'], label='Validation Accuracy')
        axes[1].set_title('Model Accuracy')
        axes[1].set_xlabel('Epoch')
        axes[1].set_ylabel('Accuracy')
        axes[1].legend()
        axes[1].grid(True)
        
        plt.tight_layout()
        plt.savefig('new_9diseases_training_history.png', dpi=100)
        print("✓ Graph saved: new_9diseases_training_history.png")
        plt.close()
    except Exception as e:
        print(f"⚠ Could not generate graph: {e}")
    
    print("\n" + "="*70)
    print("✓ Training Complete!")
    print("="*70)

if __name__ == "__main__":
    try:
        train_new_diseases()
    except KeyboardInterrupt:
        print("\n\n✗ Training interrupted by user")
    except Exception as e:
        print(f"\n✗ Error: {e}")
        import traceback
        traceback.print_exc()
