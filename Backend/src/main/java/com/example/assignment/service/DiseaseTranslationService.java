package com.example.assignment.service;

import org.springframework.stereotype.Service;
import java.util.*;

/**
 * Disease Translation and Information Service
 * Provides bilingual (English/Bengali) disease information with treatment and prevention
 */
@Service
public class DiseaseTranslationService {

    private final Map<String, Map<String, String>> diseaseDatabase;

    public DiseaseTranslationService() {
        this.diseaseDatabase = initializeDiseaseDatabase();
    }

    /**
     * Initialize comprehensive disease database with treatment and prevention info
     */
    private Map<String, Map<String, String>> initializeDiseaseDatabase() {
        Map<String, Map<String, String>> database = new HashMap<>();

        // Early Blight
        database.put("Early Blight", createDiseaseEntry(
                "Early Blight",
                "আর্লি ব্লাইট",
                "High",
                "উচ্চ",
                "Remove infected leaves. Apply fungicide like chlorothalonil or mancozeb every 7-10 days.",
                "সংক্রমিত পাতা অপসারণ করুন। ক্লোরোথালোনিল বা ম্যাঙ্কোজেব প্রতি ৭-১০ দিনে প্রয়োগ করুন।",
                "Ensure proper spacing between plants. Maintain good air circulation. Remove lower leaves.",
                "গাছের মধ্যে সঠিক দূরত্ব বজায় রাখুন। ভাল বায়ু সংচালন নিশ্চিত করুন। নীচের পাতা অপসারণ করুন।"
        ));

        // Late Blight
        database.put("Late Blight", createDiseaseEntry(
                "Late Blight",
                "লেট ব্লাইট",
                "Very High",
                "অত্যন্ত উচ্চ",
                "Apply copper-based fungicides immediately. Remove affected plants. Improve drainage.",
                "তাৎক্ষণিকভাবে তামা-ভিত্তিক ছত্রাকনাশক প্রয়োগ করুন। সংক্রমিত গাছ অপসারণ করুন।",
                "Avoid overhead watering. Ensure good air circulation. Rotate crops annually.",
                "ওভারহেড ওয়াটারিং এড়িয়ে চলুন। প্রতি বছর ফসল ঘোরান।"
        ));

        // Leaf Spot
        database.put("Leaf Spot", createDiseaseEntry(
                "Leaf Spot",
                "পাতায় দাগ",
                "Medium",
                "মধ্যম",
                "Remove infected leaves. Apply bordeaux mixture or sulphur-based fungicides.",
                "সংক্রমিত পাতা অপসারণ করুন। বোর্ডো মিশ্রণ বা সালফার-ভিত্তিক ছত্রাকনাশক প্রয়োগ করুন।",
                "Maintain proper plant hygiene. Avoid wetting leaves when watering. Remove crop residue.",
                "উদ্ভিদের স্বাস্থ্যবিধি বজায় রাখুন। জল দেওয়ার সময় পাতা ভেজাবেন না।"
        ));

        // Powdery Mildew
        database.put("Powdery Mildew", createDiseaseEntry(
                "Powdery Mildew",
                "পাউডারি মিল্ডিউ",
                "Medium",
                "মধ্যম",
                "Spray sulfur dust or neem oil solution. Ensure adequate spacing for air circulation.",
                "সালফার ডাস্ট বা নিম তেল স্প্রে করুন। পর্যাপ্ত বায়ু সংচালন নিশ্চিত করুন।",
                "Improve air circulation. Remove heavily infected leaves. Avoid dense planting.",
                "বায়ু সংচালন উন্নত করুন। ভারীভাবে সংক্রমিত পাতা অপসারণ করুন।"
        ));

        // Rust
        database.put("Rust", createDiseaseEntry(
                "Rust",
                "মরিচা",
                "High",
                "উচ্চ",
                "Apply sulphur-based fungicides regularly. Remove infected leaves immediately.",
                "নিয়মিত সালফার-ভিত্তিক ছত্রাকনাশক প্রয়োগ করুন। সংক্রমিত পাতা তাৎক্ষণিকভাবে অপসারণ করুন।",
                "Maintain plant vigor with proper nutrition. Avoid overhead irrigation. Rotate crops.",
                "উদ্ভিদের শক্তি বজায় রাখুন। ওভারহেড সেচ এড়িয়ে চলুন।"
        ));

        // Wilt
        database.put("Wilt", createDiseaseEntry(
                "Wilt",
                "অঙ্কুর শুকানো",
                "Very High",
                "অত্যন্ত উচ্চ",
                "Remove affected plants immediately. Sterilize tools. Use resistant varieties.",
                "সংক্রমিত গাছ তাৎক্ষণিকভাবে অপসারণ করুন। সরঞ্জাম জীবাণুমুক্ত করুন।",
                "Use resistant varieties. Practice crop rotation for 3-4 years. Avoid waterlogging.",
                "প্রতিরোধী জাত ব্যবহার করুন। ৩-৪ বছরের জন্য ফসল ঘোরান।"
        ));

        // Wheat Rust
        database.put("Wheat Rust", createDiseaseEntry(
                "Wheat Rust",
                "গমের মরিচা",
                "High",
                "উচ্চ",
                "Apply propiconazole or azoxystrobin fungicides. Use resistant wheat varieties.",
                "প্রোপিকোনাজোল বা এজোক্সিস্ট্রোবিন ছত্রাকনাশক প্রয়োগ করুন।",
                "Sow resistant varieties. Clean equipment between fields. Early warning system.",
                "প্রতিরোধী জাত বপন করুন। ক্ষেতের মধ্যে সরঞ্জাম পরিষ্কার করুন।"
        ));

        // Brown Spot
        database.put("Brown Spot", createDiseaseEntry(
                "Brown Spot",
                "বাদামী দাগ",
                "Medium",
                "মধ্যম",
                "Apply tricyclazole fungicide. Remove infected leaves. Improve field drainage.",
                "ট্রিসাইক্লাজোল ছত্রাকনাশক প্রয়োগ করুন। সংক্রমিত পাতা অপসারণ করুন।",
                "Maintain proper nitrogen levels. Ensure good drainage. Use clean seeds.",
                "উপযুক্ত নাইট্রোজেন স্তর বজায় রাখুন। ভাল নিকাশ নিশ্চিত করুন।"
        ));

        // Rice Blast
        database.put("Rice Blast", createDiseaseEntry(
                "Rice Blast",
                "ধানের ব্লাস্ট",
                "Very High",
                "অত্যন্ত উচ্চ",
                "Apply tricyclazole or isoprothiolane. Use resistant varieties. Avoid excessive nitrogen.",
                "ট্রিসাইক্লাজোল প্রয়োগ করুন। প্রতিরোধী জাত ব্যবহার করুন।",
                "Avoid excessive nitrogen. Maintain proper water management. Use resistant varieties.",
                "অতিরিক্ত নাইট্রোজেন এড়িয়ে চলুন। জল ব্যবস্থাপনা উন্নত করুন।"
        ));

        // Sheath Blight
        database.put("Sheath Blight", createDiseaseEntry(
                "Sheath Blight",
                "শিথ ব্লাইট",
                "High",
                "উচ্চ",
                "Apply hexaconazole or propiconazole. Reduce nitrogen fertilizer. Improve drainage.",
                "হেক্সাকোনাজোল প্রয়োগ করুন। নাইট্রোজেন সার কমান।",
                "Reduce nitrogen fertilizer. Improve water drainage. Use resistant varieties.",
                "নাইট্রোজেন সার কমান। জল নিকাশ উন্নত করুন।"
        ));

        // Scab
        database.put("Scab", createDiseaseEntry(
                "Scab",
                "স্ক্যাব",
                "Medium",
                "মধ্যম",
                "Apply bordeaux mixture. Remove infected tubers. Use clean seed potatoes.",
                "বোর্ডো মিশ্রণ প্রয়োগ করুন। সংক্রমিত কন্দ অপসারণ করুন।",
                "Use certified seed potatoes. Maintain proper soil pH. Rotate crops annually.",
                "সার্টিফাইড আলু বীজ ব্যবহার করুন। মাটির pH বজায় রাখুন।"
        ));

        // Rot
        database.put("Rot", createDiseaseEntry(
                "Rot",
                "পচা",
                "High",
                "উচ্চ",
                "Improve soil drainage. Apply copper fungicides. Remove affected plants immediately.",
                "মাটির নিকাশ উন্নত করুন। তামা ছত্রাকনাশক প্রয়োগ করুন।",
                "Improve soil drainage and aeration. Avoid overwatering. Practice crop rotation.",
                "মাটির নিকাশ উন্নত করুন। অতিরিক্ত জল দেওয়া এড়িয়ে চলুন।"
        ));

        return database;
    }

    /**
     * Create disease information entry
     */
    private Map<String, String> createDiseaseEntry(
            String diseaseEn, String diseaseBn,
            String severityEn, String severityBn,
            String treatmentEn, String treatmentBn,
            String preventionEn, String preventionBn) {

        Map<String, String> entry = new HashMap<>();
        entry.put("diseaseEnglish", diseaseEn);
        entry.put("diseaseBengali", diseaseBn);
        entry.put("severityEnglish", severityEn);
        entry.put("severityBengali", severityBn);
        entry.put("treatmentEnglish", treatmentEn);
        entry.put("treatmentBengali", treatmentBn);
        entry.put("preventionEnglish", preventionEn);
        entry.put("preventionBengali", preventionBn);
        return entry;
    }

    /**
     * Get disease information by disease name and crop type
     */
    public Map<String, Object> getDiseaseInformation(String diseaseName, String cropType) {
        Map<String, Object> info = new LinkedHashMap<>();

        Map<String, String> diseaseEntry = diseaseDatabase.get(diseaseName);
        if (diseaseEntry != null) {
            info.putAll(diseaseEntry);
        } else {
            // Default fallback
            info.put("diseaseEnglish", diseaseName);
            info.put("diseaseBengali", "অজানা রোগ");
            info.put("severityEnglish", "Unknown");
            info.put("severityBengali", "অজানা");
            info.put("treatmentEnglish", "Consult agricultural expert for specific treatment");
            info.put("treatmentBengali", "নির্দিষ্ট চিকিৎসার জন্য কৃষি বিশেষজ্ঞের সাথে পরামর্শ করুন");
            info.put("preventionEnglish", "Maintain good crop health and hygiene practices");
            info.put("preventionBengali", "ফসলের স্বাস্থ্য এবং স্বাস্থ্যবিধি বজায় রাখুন");
        }

        return info;
    }

    /**
     * Get all available diseases
     */
    public List<String> getAllDiseases() {
        return new ArrayList<>(diseaseDatabase.keySet());
    }
}
