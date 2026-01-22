import React, { useState } from 'react';
import axios from 'axios';
import { Upload, AlertCircle, CheckCircle, Loader } from 'lucide-react';

const DiseaseDetection = () => {
  const [file, setFile] = useState(null);
  const [cropType, setCropType] = useState('Tomato');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [preview, setPreview] = useState(null);

  const cropTypes = ['Cashew', 'Cassava', 'Maize', 'Tomato'];
  const severityColors = {
    'Critical': 'bg-red-100 text-red-800 border-red-300',
    'High': 'bg-orange-100 text-orange-800 border-orange-300',
    'Medium': 'bg-yellow-100 text-yellow-800 border-yellow-300',
    'Low': 'bg-blue-100 text-blue-800 border-blue-300',
    'None': 'bg-green-100 text-green-800 border-green-300'
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setError(null);

      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleDetect = async () => {
    if (!file) {
      setError('Please select an image file');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null); // Clear previous results

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('cropType', cropType);

      console.log('🚀 Sending detection request...');
      console.log('📁 File:', file.name);
      console.log('🌾 Crop Type:', cropType);
      
      const response = await axios.post(
        'http://localhost:8080/api/disease/detect',
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        }
      );

      console.log('✅ Response received:', response);
      console.log('📊 Response data:', response.data);
      console.log('🔍 Primary detection:', response.data?.primary_detection);
      console.log('✔️ Success flag:', response.data?.success);

      if (response.data && (response.data.success === true || response.data.primary_detection)) {
        console.log('💾 Setting result state...');
        setResult(response.data);
        console.log('✅ Result set successfully!');
      } else {
        console.warn('⚠️ Invalid response format:', response.data);
        setError(response.data?.error || 'Detection failed - no results returned');
      }
    } catch (err) {
      console.error('❌ ERROR occurred!');
      console.error('Full error object:', err);
      console.error('Response data:', err.response?.data);
      console.error('Response status:', err.response?.status);
      
      let errorMsg = 'Failed to connect to API. Make sure both Flask and Spring Boot servers are running.';
      if (err.response?.status === 401) {
        errorMsg = 'Unauthorized. Please login again.';
      } else if (err.response?.status === 403) {
        errorMsg = 'Forbidden. You do not have permission.';
      } else if (err.response?.status === 400) {
        errorMsg = err.response.data?.error || 'Bad request - invalid image';
      } else if (err.response?.data?.error) {
        errorMsg = err.response.data.error;
      }
      
      setError(errorMsg);
    } finally {
      setLoading(false);
      console.log('🏁 Detection request completed');
    }
  };

  const getSeverityIcon = (severity) => {
    if (severity === 'Critical' || severity === 'High') {
      return <AlertCircle className="w-5 h-5" />;
    }
    return <CheckCircle className="w-5 h-5" />;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">🌾 Crop Disease Detection</h1>
          <p className="text-gray-600">AI-powered disease identification for your crops</p>
        </div>

        {/* Main Container */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          {/* Upload Section */}
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            {/* File Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-4">
                📸 Upload Crop Image
              </label>

              <div className="border-2 border-dashed border-green-300 rounded-lg p-6 text-center cursor-pointer hover:border-green-500 transition"
                onClick={() => document.getElementById('fileInput').click()}>
                {preview ? (
                  <div>
                    <img src={preview} alt="Preview" className="w-full h-48 object-cover rounded mb-2" />
                    <p className="text-sm text-gray-600">{file?.name}</p>
                  </div>
                ) : (
                  <div>
                    <Upload className="w-12 h-12 mx-auto text-green-500 mb-2" />
                    <p className="text-gray-600">Click to upload or drag and drop</p>
                    <p className="text-xs text-gray-500">JPG, PNG, GIF up to 10MB</p>
                  </div>
                )}
              </div>

              <input
                id="fileInput"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>

            {/* Crop Type & Detect Button */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                🌱 Crop Type
              </label>

              <select
                value={cropType}
                onChange={(e) => setCropType(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-4 focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                {cropTypes.map(crop => (
                  <option key={crop} value={crop}>{crop}</option>
                ))}
              </select>

              <button
                onClick={handleDetect}
                disabled={!file || loading}
                className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold py-3 rounded-lg hover:from-green-600 hover:to-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition flex items-center justify-center"
              >
                {loading ? (
                  <>
                    <Loader className="w-5 h-5 mr-2 animate-spin" />
                    Detecting Disease...
                  </>
                ) : (
                  '🔍 Detect Disease'
                )}
              </button>

              {error && (
                <div className="mt-4 p-4 bg-red-100 border border-red-300 text-red-700 rounded-lg text-sm">
                  {error}
                </div>
              )}
            </div>
          </div>

          {/* Results Section */}
          {result && (
            <div className="mt-8 pt-8 border-t-2 border-gray-200">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">🔬 Detection Results</h2>

              {result.primary_detection ? (
                <div className="space-y-6">
                  {/* Disease Card */}
                  <div className={`p-6 rounded-lg border-2 ${severityColors[result.primary_detection.recommendations?.severity] || 'bg-blue-50 border-blue-300'}`}>
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-bold">
                          {result.primary_detection.disease || 'Unknown Disease'}
                        </h3>
                        {result.primary_detection.recommendations?.bn && (
                          <p className="text-lg font-semibold text-gray-700">
                            {result.primary_detection.recommendations.bn}
                          </p>
                        )}
                        <p className="text-sm text-gray-600 mt-1">
                          Crop: <span className="font-semibold">{result.primary_detection.crop || 'Unknown'}</span>
                        </p>
                      </div>
                      {getSeverityIcon(result.primary_detection.recommendations?.severity)}
                    </div>

                    {/* Confidence & Severity */}
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="bg-white bg-opacity-50 p-3 rounded">
                        <p className="text-sm text-gray-600">Confidence</p>
                        <p className="text-2xl font-bold text-blue-600">
                          {result.primary_detection.confidence || 0}%
                        </p>
                      </div>
                      <div className="bg-white bg-opacity-50 p-3 rounded">
                        <p className="text-sm text-gray-600">Severity</p>
                        <p className="text-lg font-bold">
                          {result.primary_detection.recommendations?.severity || 'Unknown'}
                        </p>
                      </div>
                    </div>

                    {/* Treatment & Prevention */}
                    {result.primary_detection.recommendations && (
                      <div className="space-y-4">
                        {/* Treatment */}
                        <div className="bg-white bg-opacity-70 p-4 rounded">
                          <h4 className="font-semibold text-gray-800 mb-2">💊 Treatment</h4>
                          <p className="text-sm text-gray-700 mb-2">
                            {result.primary_detection.recommendations.treatment || 'No treatment info available'}
                          </p>
                          {result.primary_detection.recommendations.treatment_bengali && (
                            <p className="text-sm text-gray-600 italic">
                              {result.primary_detection.recommendations.treatment_bengali}
                            </p>
                          )}
                        </div>

                        {/* Prevention */}
                        <div className="bg-white bg-opacity-70 p-4 rounded">
                          <h4 className="font-semibold text-gray-800 mb-2">🛡️ Prevention</h4>
                          <p className="text-sm text-gray-700 mb-2">
                            {result.primary_detection.recommendations.prevention || 'No prevention info available'}
                          </p>
                          {result.primary_detection.recommendations.prevention_bengali && (
                            <p className="text-sm text-gray-600 italic">
                              {result.primary_detection.recommendations.prevention_bengali}
                            </p>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Alternative Predictions */}
                  {result.all_predictions && result.all_predictions.length > 1 && (
                    <div className="mt-6">
                      <h4 className="font-semibold text-gray-800 mb-3">📊 Alternative Predictions</h4>
                      <div className="space-y-2">
                        {result.all_predictions.slice(1, 4).map((pred, idx) => (
                          <div key={idx} className="flex justify-between items-center p-3 bg-gray-100 rounded">
                            <span className="text-sm text-gray-700">
                              {pred.disease} ({pred.crop})
                            </span>
                            <span className="text-sm font-semibold text-gray-600">
                              {pred.confidence}%
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Model Info */}
                  <div className="text-xs text-gray-500 pt-4 border-t border-gray-200">
                    <p>Model: {result.model_version} | Accuracy Range: {result.model_accuracy_range}</p>
                    <p>Detected at: {new Date(result.timestamp).toLocaleString()}</p>
                  </div>
                </div>
              ) : (
                <div className="p-4 bg-yellow-100 border border-yellow-300 text-yellow-700 rounded-lg">
                  {result.error || 'Unable to detect disease. Please try again.'}
                </div>
              )}
            </div>
          )}

          {/* Instructions */}
          {!result && (
            <div className="mt-8 p-6 bg-blue-50 border border-blue-200 rounded-lg">
              <h3 className="font-semibold text-blue-900 mb-2">📝 How to Use</h3>
              <ol className="text-sm text-blue-800 space-y-1">
                <li>1. Select your crop type (Cashew, Cassava, Maize, or Tomato)</li>
                <li>2. Upload a clear image of the affected leaf or plant</li>
                <li>3. Click "Detect Disease" to analyze the image</li>
                <li>4. View treatment and prevention recommendations</li>
                <li>5. Take action based on the severity level</li>
              </ol>
            </div>
          )}
        </div>

        {/* Model Info Footer */}
        <div className="mt-8 text-center text-sm text-gray-600">
          <p>🤖 Powered by AI-trained CNN Model (MobileNetV2 + Transfer Learning)</p>
          <p>📊 Supports 22 disease classes across 4 crop types</p>
        </div>
      </div>
    </div>
  );
};

export default DiseaseDetection;
