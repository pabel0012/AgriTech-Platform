package com.example.assignment;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.Date;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DiseaseDetectionResponse {
    private String diseaseEnglish;
    private String diseaseBengali;
    private String severityEnglish;
    private String severityBengali;
    private String treatmentEnglish;
    private String treatmentBengali;
    private String preventionEnglish;
    private String preventionBengali;
    private String confidence;
    private String cropType;
    private Date detectedAt;
}
