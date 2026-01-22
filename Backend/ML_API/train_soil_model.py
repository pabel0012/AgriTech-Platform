"""
Soil Analysis Model Training Script
Trains a CNN model to classify different soil types
"""

import os
os.environ['TF_CPP_MIN_LOG_LEVEL'] = '2'  # Suppress TensorFlow warnings
os.environ['TF_ENABLE_ONEDNN_OPTS'] = '0'  # Disable oneDNN custom operations

import warnings
warnings.filterwarnings('ignore')

import numpy as np
import tensorflow as tf
from tensorflow import keras
from tensorflow.keras import layers
from tensorflow.keras.preprocessing.image import ImageDataGenerator
from tensorflow.keras.applications import MobileNetV2
from tensorflow.keras.callbacks import EarlyStopping, ModelCheckpoint, ReduceLROnPlateau
import json

# Suppress TensorFlow logs
tf.get_logger().setLevel('ERROR')

# Set random seeds
np.random.seed(42)
tf.random.set_seed(42)

# Configuration
IMG_SIZE = 224
BATCH_SIZE = 32
EPOCHS = 50
DATA_DIR = "soil analysis"

class SoilAnalysisTrainer:
    def __init__(self):
        self.img_size = IMG_SIZE
        self.batch_size = BATCH_SIZE
        self.epochs = EPOCHS
        self.model = None
        self.history = None
        self.class_names = None
        
    def create_data_generators(self):
        """Create training and validation data generators"""
        print("Creating data generators for soil analysis...")
        
        # Training data augmentation
        train_datagen = ImageDataGenerator(
            rescale=1./255,
            rotation_range=30,
            width_shift_range=0.2,
            height_shift_range=0.2,
            shear_range=0.2,
            zoom_range=0.2,
            horizontal_flip=True,
            vertical_flip=True,
            validation_split=0.2  # 80% train, 20% validation
        )
        
        # Training generator
        train_generator = train_datagen.flow_from_directory(
            DATA_DIR,
            target_size=(self.img_size, self.img_size),
            batch_size=self.batch_size,
            class_mode='categorical',
            subset='training',
            shuffle=True
        )
        
        # Validation generator
        val_generator = train_datagen.flow_from_directory(
            DATA_DIR,
            target_size=(self.img_size, self.img_size),
            batch_size=self.batch_size,
            class_mode='categorical',
            subset='validation',
            shuffle=False
        )
        
        # Save class names
        self.class_names = list(train_generator.class_indices.keys())
        print(f"Found {len(self.class_names)} soil types: {self.class_names}")
        
        return train_generator, val_generator
    
    def build_model(self, num_classes):
        """Build transfer learning model using MobileNetV2"""
        print(f"Building model for {num_classes} soil classes...")
        
        # Load pre-trained MobileNetV2
        base_model = MobileNetV2(
            input_shape=(self.img_size, self.img_size, 3),
            include_top=False,
            weights='imagenet'
        )
        
        # Freeze base model initially
        base_model.trainable = False
        
        # Build model
        model = keras.Sequential([
            base_model,
            layers.GlobalAveragePooling2D(),
            layers.BatchNormalization(),
            layers.Dropout(0.5),
            layers.Dense(256, activation='relu'),
            layers.BatchNormalization(),
            layers.Dropout(0.3),
            layers.Dense(num_classes, activation='softmax')
        ])
        
        # Compile model
        model.compile(
            optimizer=keras.optimizers.Adam(learning_rate=0.001),
            loss='categorical_crossentropy',
            metrics=['accuracy']
        )
        
        self.model = model
        print("Model built successfully!")
        return model
    
    def train(self):
        """Train the model"""
        print("Starting soil analysis model training...")
        
        # Create data generators
        train_gen, val_gen = self.create_data_generators()
        num_classes = len(self.class_names)
        
        # Build model
        self.build_model(num_classes)
        
        # Callbacks
        callbacks = [
            EarlyStopping(
                monitor='val_accuracy',
                patience=10,
                restore_best_weights=True,
                verbose=1
            ),
            ModelCheckpoint(
                'best_soil_model.keras',
                monitor='val_accuracy',
                save_best_only=True,
                verbose=1
            ),
            ReduceLROnPlateau(
                monitor='val_loss',
                factor=0.5,
                patience=5,
                min_lr=1e-7,
                verbose=1
            )
        ]
        
        # Train model
        print("Training phase 1: Transfer learning with frozen base...")
        history1 = self.model.fit(
            train_gen,
            validation_data=val_gen,
            epochs=20,
            callbacks=callbacks,
            verbose=1
        )
        
        # Fine-tuning: Unfreeze last layers
        print("\nTraining phase 2: Fine-tuning...")
        self.model.layers[0].trainable = True
        
        # Freeze first 100 layers, unfreeze rest
        for layer in self.model.layers[0].layers[:100]:
            layer.trainable = False
        
        # Recompile with lower learning rate
        self.model.compile(
            optimizer=keras.optimizers.Adam(learning_rate=0.0001),
            loss='categorical_crossentropy',
            metrics=['accuracy']
        )
        
        # Continue training
        history2 = self.model.fit(
            train_gen,
            validation_data=val_gen,
            epochs=self.epochs - 20,
            callbacks=callbacks,
            initial_epoch=20,
            verbose=1
        )
        
        # Save final model
        self.model.save('soil_analysis_model.keras')
        print("✅ Model saved as 'soil_analysis_model.keras'")
        
        # Save class names
        with open('soil_class_names.json', 'w') as f:
            json.dump(self.class_names, f, indent=2)
        print("✅ Class names saved to 'soil_class_names.json'")
        
        # Evaluate
        val_loss, val_acc = self.model.evaluate(val_gen)
        print(f"\n📊 Final Validation Accuracy: {val_acc*100:.2f}%")
        
        return history1, history2

if __name__ == '__main__':
    print("="*60)
    print("🌱 SOIL ANALYSIS MODEL TRAINING")
    print("="*60)
    
    # Check if dataset exists
    if not os.path.exists(DATA_DIR):
        print(f"❌ Error: Dataset directory '{DATA_DIR}' not found!")
        exit(1)
    
    # Train model
    trainer = SoilAnalysisTrainer()
    trainer.train()
    
    print("\n" + "="*60)
    print("✅ Training completed successfully!")
    print("="*60)
    print("\nGenerated files:")
    print("  - best_soil_model.keras (best model during training)")
    print("  - soil_analysis_model.keras (final model)")
    print("  - soil_class_names.json (class names)")
    print("\nNext steps:")
    print("  1. Test the model: python test_soil_model.py")
    print("  2. Start Flask API: python app.py")
