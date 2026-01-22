import os
import shutil
from PIL import Image

def clean_corrupted_images(dataset_dir):
    """Remove corrupted images from dataset"""
    removed_count = 0
    
    for root, dirs, files in os.walk(dataset_dir):
        for file in files:
            if file.lower().endswith(('.jpg', '.jpeg', '.png', '.gif', '.bmp')):
                file_path = os.path.join(root, file)
                try:
                    img = Image.open(file_path)
                    img.verify()
                except Exception as e:
                    print(f"Removing corrupted image: {file_path}")
                    os.remove(file_path)
                    removed_count += 1
    
    return removed_count

if __name__ == "__main__":
    dataset_dir = "dataset"
    print(f"Cleaning corrupted images from {dataset_dir}...")
    
    removed = clean_corrupted_images(dataset_dir)
    print(f"✅ Removed {removed} corrupted images")
