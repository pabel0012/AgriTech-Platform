import requests
import json
from flask import Flask, request, jsonify

BASE_URL = "http://localhost:5000"

def test_api():
    """Test API endpoints"""
    
    # Test health check
    print("Testing /health endpoint...")
    try:
        response = requests.get(f"{BASE_URL}/health")
        print(f"✅ Health: {response.status_code}")
    except Exception as e:
        print(f"❌ Health failed: {e}")
    
    # Test disease detection
    print("\nTesting /detect endpoint...")
    test_data = {
        "image_path": "test_image.jpg"
    }
    try:
        response = requests.post(f"{BASE_URL}/detect", json=test_data)
        print(f"✅ Disease Detection: {response.status_code}")
        print(f"Response: {response.json()}")
    except Exception as e:
        print(f"❌ Disease Detection failed: {e}")
    
    # Test soil analysis
    print("\nTesting /soil-analyze endpoint...")
    try:
        response = requests.post(f"{BASE_URL}/soil-analyze", json=test_data)
        print(f"✅ Soil Analysis: {response.status_code}")
        print(f"Response: {response.json()}")
    except Exception as e:
        print(f"❌ Soil Analysis failed: {e}")

if __name__ == "__main__":
    test_api()
