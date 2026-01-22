import os
import json
from PIL import Image

def find_bad_images(directory):
    """Find corrupted or bad image files"""
    bad_images = []
    
    for root, dirs, files in os.walk(directory):
        for file in files:
            if file.lower().endswith(('.jpg', '.jpeg', '.png', '.gif', '.bmp')):
                file_path = os.path.join(root, file)
                try:
                    img = Image.open(file_path)
                    img.verify()
                except Exception as e:
                    bad_images.append({
                        "file": file_path,
                        "error": str(e)
                    })
    
    return bad_images

if __name__ == "__main__":
    dataset_dir = "dataset"
    print(f"Scanning {dataset_dir} for bad images...")
    
    bad = find_bad_images(dataset_dir)
    
    if bad:
        print(f"Found {len(bad)} bad images:")
        for item in bad:
            print(f"  - {item['file']}: {item['error']}")
            # Optional: remove bad image
            # os.remove(item['file'])
    else:
        print("✅ All images are valid")
