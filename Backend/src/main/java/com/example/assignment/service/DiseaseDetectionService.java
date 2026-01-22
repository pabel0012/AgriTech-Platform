package com.example.assignment.service;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.client.RestTemplate;
import org.springframework.http.*;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.core.io.ByteArrayResource;
import java.io.IOException;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;

/**
 * Disease Detection Service - Local Flask ML API
 * Detects crop diseases using local ML model (free, no billing)
 */
@Service
public class DiseaseDetectionService {

    @Value("${ml.api.url:http://localhost:5000/api/ml/detect}")
    private String mlApiUrl;

    @Value("${ml.api.enabled:true}")
    private boolean mlApiEnabled;

    private final RestTemplate restTemplate = new RestTemplate();

    /**
     * Main method to detect disease from uploaded image
     * Uses local Flask ML API for detection
     */
    public Map<String, Object> detectDisease(MultipartFile file, String cropType) throws IOException {
        if (!mlApiEnabled) {
            return generateErrorResult("Disease detection is currently disabled");
        }

        if (file == null || file.isEmpty()) {
            return generateErrorResult("No file uploaded");
        }

        // Validate file type
        String contentType = file.getContentType();
        if (contentType == null || !isValidImageType(contentType)) {
            return generateErrorResult("Invalid file type. Please upload an image (JPG, PNG, GIF, BMP)");
        }

        // Validate file size (10MB max)
        long maxFileSize = 10 * 1024 * 1024;
        if (file.getSize() > maxFileSize) {
            return generateErrorResult("File size exceeds 10MB limit");
        }

        try {
            // Call Flask ML API
            Map<String, Object> mlResult = callFlaskMLAPI(file, cropType);
            
            if (mlResult != null && (Boolean)mlResult.getOrDefault("success", false)) {
                return mlResult;
            }
        } catch (Exception e) {
            System.err.println("⚠️ ML API call failed: " + e.getMessage());
            System.err.println("Make sure Flask server is running: python ML_API/app.py");
        }

        // Fallback result
        return generateFallbackResult(cropType);
    }

    /**
     * Call local Flask ML API with retry logic
     */
    private Map<String, Object> callFlaskMLAPI(MultipartFile file, String cropType) throws IOException {
        int maxRetries = 3;
        long retryDelay = 1000; // 1 second
        
        for (int attempt = 1; attempt <= maxRetries; attempt++) {
            try {
                System.out.println("🔄 Attempt " + attempt + "/" + maxRetries + " - Calling Flask ML API at: " + mlApiUrl);
                System.out.println("📁 File: " + file.getOriginalFilename() + " (" + file.getSize() + " bytes)");
                System.out.println("🌾 Crop Type: " + cropType);
                
                // Create multipart request with proper form data
                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.MULTIPART_FORM_DATA);

                // Create body with proper resource
                LinkedMultiValueMap<String, Object> body = new LinkedMultiValueMap<>();
                
                // Add file with proper ByteArrayResource
                ByteArrayResource fileResource = new ByteArrayResource(file.getBytes()) {
                    @Override
                    public String getFilename() {
                        return file.getOriginalFilename();
                    }
                };
                body.add("file", fileResource);
                body.add("cropType", cropType != null ? cropType : "Unknown");

                HttpEntity<LinkedMultiValueMap<String, Object>> requestEntity = 
                    new HttpEntity<>(body, headers);

                System.out.println("📤 Sending request to Flask API...");
                
                // Call Flask API
                @SuppressWarnings("unchecked")
                ResponseEntity<Map<String, Object>> response = (ResponseEntity<Map<String, Object>>) (ResponseEntity<?>) restTemplate.postForEntity(
                    mlApiUrl,
                    requestEntity,
                    Map.class
                );

                System.out.println("📥 Response Status: " + response.getStatusCode());
                
                if (response.getStatusCode() == HttpStatus.OK) {
                    Map<String, Object> body_response = response.getBody();
                    if (body_response != null) {
                        // Check if Flask API response has the expected structure
                        boolean hasSuccess = body_response.containsKey("success") && (Boolean)body_response.get("success");
                        boolean hasPrimaryDetection = body_response.containsKey("primary_detection");
                        
                        if (hasSuccess || hasPrimaryDetection) {
                            System.out.println("✅ Flask ML API call successful on attempt " + attempt);
                            
                            // Log the detected disease
                            if (hasPrimaryDetection) {
                                @SuppressWarnings("unchecked")
                                Map<String, Object> primaryDetection = (Map<String, Object>) body_response.get("primary_detection");
                                if (primaryDetection != null) {
                                    System.out.println("📊 Detected: " + primaryDetection.get("disease") + " (" + primaryDetection.get("confidence") + "%)");
                                }
                            }
                            
                            // Log full response for debugging
                            System.out.println("📤 Returning response to frontend: " + body_response);
                            
                            return body_response;
                        } else {
                            System.out.println("⚠️ Response OK but missing expected fields");
                            System.out.println("Response: " + body_response);
                        }
                    }
                } else {
                    System.out.println("⚠️ Non-OK Status: " + response.getStatusCode());
                    System.out.println("Body: " + response.getBody());
                }
            } catch (Exception e) {
                System.err.println("❌ Attempt " + attempt + " failed: " + e.getClass().getSimpleName() + " - " + e.getMessage());
                e.printStackTrace();
                
                if (attempt < maxRetries) {
                    try {
                        System.out.println("⏳ Retrying in " + (retryDelay/1000) + " seconds...");
                        Thread.sleep(retryDelay);
                    } catch (InterruptedException ie) {
                        Thread.currentThread().interrupt();
                    }
                } else {
                    System.err.println("❌ All " + maxRetries + " attempts failed. Flask API at " + mlApiUrl + " is not responding.");
                    System.err.println("💡 Make sure Flask is running: python ML_API/app.py");
                }
            }
        }
        return null;
    }

    /**
     * Validate image file type
     */
    private boolean isValidImageType(String contentType) {
        return contentType.equals("image/jpeg") ||
               contentType.equals("image/png") ||
               contentType.equals("image/gif") ||
               contentType.equals("image/bmp") ||
               contentType.equals("image/webp");
    }

    /**
     * Generate error result
     */
    private Map<String, Object> generateErrorResult(String errorMessage) {
        Map<String, Object> result = new LinkedHashMap<>();
        result.put("success", false);
        result.put("error", errorMessage);
        result.put("detectedAt", LocalDateTime.now().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME));
        return result;
    }

    /**
     * Generate fallback result when Flask API is unavailable
     */
    private Map<String, Object> generateFallbackResult(String cropType) {
        Map<String, Object> result = new LinkedHashMap<>();
        
        // Primary detection structure matching Flask format
        Map<String, Object> primaryDetection = new LinkedHashMap<>();
        primaryDetection.put("disease", "Unable to detect");
        primaryDetection.put("crop", cropType != null ? cropType : "Unknown");
        primaryDetection.put("confidence", 0.0);
        primaryDetection.put("class_name", "unknown");
        
        // Recommendations structure
        Map<String, Object> recommendations = new LinkedHashMap<>();
        recommendations.put("bn", "সনাক্ত করতে পারেনি");
        recommendations.put("treatment", "Local ML API is not running. Start Flask: python ML_API/app.py");
        recommendations.put("treatment_bengali", "স্থানীয় ML API চলছে না। Flask শুরু করুন: python ML_API/app.py");
        recommendations.put("prevention", "Ensure Flask server is running on port 5000");
        recommendations.put("prevention_bengali", "Flask সার্ভার পোর্ট ৫০০০ এ চলছে নিশ্চিত করুন");
        recommendations.put("severity", "Unknown");
        
        primaryDetection.put("recommendations", recommendations);
        
        result.put("success", true);
        result.put("primary_detection", primaryDetection);
        result.put("all_predictions", new ArrayList<>());
        result.put("model_version", "2.0");
        result.put("model_accuracy_range", "85-95%");
        result.put("timestamp", LocalDateTime.now().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME));
        
        return result;
    }
}

