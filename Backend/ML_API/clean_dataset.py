import os
import shutil
from pathlib import Path

def clean_dataset(dataset_dir):
    """Clean and organize dataset directory"""
    removed_files = 0
    empty_dirs = 0
    
    print(f"Cleaning dataset: {dataset_dir}")
    
    # Remove empty directories
    for root, dirs, files in os.walk(dataset_dir, topdown=False):
        for dir_name in dirs:
            dir_path = os.path.join(root, dir_name)
            try:
                if not os.listdir(dir_path):
                    os.rmdir(dir_path)
                    print(f"Removed empty directory: {dir_path}")
                    empty_dirs += 1
            except Exception as e:
                print(f"Error removing directory {dir_path}: {e}")
    
    # Remove unwanted files
    unwanted_extensions = ['.tmp', '.bak', '.log', '.DS_Store']
    for root, dirs, files in os.walk(dataset_dir):
        for file in files:
            if any(file.endswith(ext) for ext in unwanted_extensions):
                file_path = os.path.join(root, file)
                try:
                    os.remove(file_path)
                    print(f"Removed: {file_path}")
                    removed_files += 1
                except Exception as e:
                    print(f"Error removing {file_path}: {e}")
    
    return removed_files, empty_dirs

if __name__ == "__main__":
    dataset_dir = "dataset"
    removed_files, empty_dirs = clean_dataset(dataset_dir)
    print(f"✅ Removed {removed_files} unwanted files and {empty_dirs} empty directories")
