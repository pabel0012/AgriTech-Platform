package com.example.assignment;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class DiseaseInfo {
    private String nameEnglish;
    private String nameBengali;
    private String severityEnglish;
    private String severityBengali;
    private String treatmentEnglish;
    private String treatmentBengali;
    private String preventionEnglish;
    private String preventionBengali;
}
