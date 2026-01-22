package com.example.assignment.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import com.example.assignment.service.SoilAnalysisService;
import java.io.IOException;
import java.util.Map;

@RestController
@RequestMapping("/api/soil-analysis")
@CrossOrigin(origins = "*")
public class SoilAnalysisController {

    @Autowired
    private SoilAnalysisService soilAnalysisService;

    @PostMapping
    public ResponseEntity<?> analyzeSoil(@RequestParam("file") MultipartFile file) {
        try {
            // Validate file
            if (file.isEmpty()) {
                return ResponseEntity.badRequest().body(Map.of("error", "File is empty"));
            }

            if (!file.getContentType().startsWith("image/")) {
                return ResponseEntity.badRequest().body(Map.of("error", "File must be an image"));
            }

            // Analyze soil from image
            Map<String, Object> analysis = soilAnalysisService.analyzeSoilImage(file);
            
            return ResponseEntity.ok(analysis);
        } catch (IOException e) {
            return ResponseEntity.badRequest().body(Map.of("error", "Failed to process image: " + e.getMessage()));
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body(Map.of("error", "Analysis failed: " + e.getMessage()));
        }
    }
}
