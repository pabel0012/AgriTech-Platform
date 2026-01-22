import os
from PIL import Image
import numpy as np

def pre_clean_dataset(dataset_dir):
    """Pre-processing dataset cleaning before training"""
    
    print(f"Pre-cleaning dataset: {dataset_dir}")
    
    min_size = (64, 64)
    removed_count = 0
    converted_count = 0
    
    for root, dirs, files in os.walk(dataset_dir):
        for file in files:
            if file.lower().endswith(('.jpg', '.jpeg', '.png', '.gif', '.bmp')):
                file_path = os.path.join(root, file)
                
                try:
                    img = Image.open(file_path)
                    
                    # Remove images that are too small
                    if img.size[0] < min_size[0] or img.size[1] < min_size[1]:
                        print(f"Removing small image: {file_path} (size: {img.size})")
                        os.remove(file_path)
                        removed_count += 1
                        continue
                    
                    # Convert RGBA to RGB
                    if img.mode == 'RGBA':
                        rgb_img = Image.new('RGB', img.size, (255, 255, 255))
                        rgb_img.paste(img, mask=img.split()[3])
                        rgb_img.save(file_path)
                        converted_count += 1
                        print(f"Converted RGBA to RGB: {file_path}")
                    
                    img.verify()
                    
                except Exception as e:
                    print(f"Error processing {file_path}: {e}")
                    if os.path.exists(file_path):
                        os.remove(file_path)
                        removed_count += 1
    
    return removed_count, converted_count

if __name__ == "__main__":
    dataset_dir = "dataset"
    removed, converted = pre_clean_dataset(dataset_dir)
    print(f"✅ Pre-cleaning complete: Removed {removed} images, Converted {converted} images")
