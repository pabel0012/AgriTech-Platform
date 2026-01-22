package com.example.assignment.controller;

import com.example.assignment.service.DiseaseDetectionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import java.util.Map;

/**
 * Disease Detection API Controller
 * Handles crop disease detection requests using Google Cloud Vision API
 */
@RestController
@RequestMapping("/api/disease")
@CrossOrigin(origins = "*")
public class DiseaseDetectionController {

    @Autowired
    private DiseaseDetectionService diseaseDetectionService;

    /**
     * Detect crop disease from uploaded image
     * ML-based analysis using Google Cloud Vision
     *
     * @param file Crop image file
     * @param cropType Type of crop (Tomato, Wheat, Rice, Potato, etc.)
     * @return Disease detection result with bilingual treatment info
     */
    @PostMapping("/detect")
    public ResponseEntity<?> detectDisease(
            @RequestParam("file") MultipartFile file,
            @RequestParam(value = "cropType", defaultValue = "Unknown Crop") String cropType) {
        try {
            // Validate file
            if (file == null || file.isEmpty()) {
                return ResponseEntity.badRequest().body(Map.of(
                        "success", false,
                        "error", "File is empty",
                        "message", "Please upload a valid crop image"
                ));
            }

            String contentType = file.getContentType();
            if (contentType == null || !contentType.startsWith("image/")) {
                return ResponseEntity.badRequest().body(Map.of(
                        "success", false,
                        "error", "Invalid file type",
                        "message", "File must be an image (JPG, PNG, GIF, BMP)"
                ));
            }

            // Detect disease from image with crop type
            Map<String, Object> detection = diseaseDetectionService.detectDisease(file, cropType);
            
            return ResponseEntity.ok(detection);
        } catch (IOException e) {
            System.err.println("❌ IOException: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.badRequest().body(Map.of(
                    "success", false,
                    "error", "Failed to process image",
                    "message", e.getMessage()
            ));
        } catch (Exception e) {
            System.err.println("❌ Unexpected error: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.internalServerError().body(Map.of(
                    "success", false,
                    "error", "Disease detection failed",
                    "message", e.getMessage()
            ));
        }
    }

    /**
     * Health check endpoint for disease detection service
     */
    @GetMapping("/health")
    public ResponseEntity<?> healthCheck() {
        return ResponseEntity.ok(Map.of(
                "status", "OK",
                "service", "Disease Detection API",
                "version", "1.0.0 (Google Cloud Vision ML)",
                "timestamp", System.currentTimeMillis()
        ));
    }
}

