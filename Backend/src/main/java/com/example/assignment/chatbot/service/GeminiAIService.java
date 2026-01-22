// package com.example.assignment.chatbot.service;

// import com.google.gson.Gson;
// import com.google.gson.JsonArray;
// import com.google.gson.JsonObject;
// import okhttp3.*;
// import org.slf4j.Logger;
// import org.slf4j.LoggerFactory;
// import org.springframework.beans.factory.annotation.Value;
// import org.springframework.stereotype.Service;

// import java.io.IOException;
// import java.util.concurrent.TimeUnit;

// @Service
// public class GeminiAIService {
    
//     private static final Logger logger = LoggerFactory.getLogger(GeminiAIService.class);
    
//     @Value("${groq.api.key}")
//     private String apiKey;
    
//     @Value("${groq.api.url}")
//     private String apiUrl;
    
//     @Value("${groq.model}")
//     private String model;
    
//     private final OkHttpClient client;
//     private final Gson gson;
    
//     public GeminiAIService() {
//         this.client = new OkHttpClient.Builder()
//                 .connectTimeout(60, TimeUnit.SECONDS)
//                 .readTimeout(60, TimeUnit.SECONDS)
//                 .writeTimeout(60, TimeUnit.SECONDS)
//                 .retryOnConnectionFailure(true)
//                 .build();
//         this.gson = new Gson();
//     }
    
//     public String getAIResponse(String userMessage) {
//         try {
//             // Validate configuration
//             if (apiKey == null || apiKey.isEmpty()) {
//                 logger.error("Groq API key is not configured");
//                 return "দুঃখিত, AI সেবা কনফিগার করা হয়নি।";
//             }
//             if (apiUrl == null || apiUrl.isEmpty()) {
//                 logger.error("Groq API URL is not configured");
//                 return "দুঃখিত, AI সেবা কনফিগার করা হয়নি।";
//             }
//             if (model == null || model.isEmpty()) {
//                 logger.error("Groq model is not configured");
//                 return "দুঃখিত, AI সেবা কনফিগার করা হয়নি।";
//             }
            
//             logger.info("Sending request to Groq API for message: {}", userMessage);
//             String systemPrompt = buildSystemPrompt();
//             JsonObject requestBody = buildGroqRequestBody(systemPrompt, userMessage);
            
//             Request request = new Request.Builder()
//                     .url(apiUrl)
//                     .post(RequestBody.create(
//                             requestBody.toString(),
//                             MediaType.parse("application/json; charset=utf-8")
//                     ))
//                     .addHeader("Authorization", "Bearer " + apiKey)
//                     .addHeader("Content-Type", "application/json")
//                     .build();
            
//             Response response = client.newCall(request).execute();
            
//             if (response.isSuccessful() && response.body() != null) {
//                 String responseBody = response.body().string();
//                 logger.debug("Groq API Response: {}", responseBody);
//                 String aiResponse = parseGroqResponse(responseBody);
                
//                 if (aiResponse != null && !aiResponse.trim().isEmpty()) {
//                     return aiResponse;
//                 } else {
//                     return "দুঃখিত, AI থেকে সঠিক উত্তর পাওয়া যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।";
//                 }
//             } else {
//                 String errorBody = response.body() != null ? response.body().string() : "No error body";
//                 logger.error("Groq API Error - Status: {}, Body: {}", response.code(), errorBody);
//                 return "দুঃখিত, AI সার্ভিস থেকে উত্তর পেতে সমস্যা হচ্ছে। (Error: " + response.code() + ")";
//             }
//         } catch (IOException e) {
//             logger.error("IOException while calling Groq API", e);
//             return "দুঃখিত, ইন্টারনেট সংযোগে সমস্যা হচ্ছে। অনুগ্রহ করে আপনার ইন্টারনেট চেক করুন।";
//         } catch (Exception e) {
//             logger.error("Unexpected error in AI Service", e);
//             return "দুঃখিত, একটি অপ্রত্যাশিত সমস্যা হয়েছে। অনুগ্রহ করে পরে চেষ্টা করুন।";
//         }
//     }
    
//     private String buildSystemPrompt() {
//         return "আপনি একজন বিশেষজ্ঞ কৃষি পরামর্শদাতা যিনি বাংলাদেশের কৃষি ও চাষাবাদ সম্পর্কে গভীর জ্ঞান রাখেন। সবসময় বাংলায় উত্তর দিন, বন্ধুত্বপূর্ণ এবং সহায়ক ভাষা ব্যবহার করুন। ফসল চাষ, মাটি, সার, রোগবালাই, কীটপতঙ্গ সম্পর্কে বিস্তারিত পরামর্শ দিন।";
//     }
    
//     private JsonObject buildGroqRequestBody(String systemPrompt, String userMessage) {
//         JsonObject requestBody = new JsonObject();
//         requestBody.addProperty("model", model);
        
//         JsonArray messages = new JsonArray();
        
//         JsonObject systemMsg = new JsonObject();
//         systemMsg.addProperty("role", "system");
//         systemMsg.addProperty("content", systemPrompt);
//         messages.add(systemMsg);
        
//         JsonObject userMsg = new JsonObject();
//         userMsg.addProperty("role", "user");
//         userMsg.addProperty("content", userMessage);
//         messages.add(userMsg);
        
//         requestBody.add("messages", messages);
//         requestBody.addProperty("temperature", 0.7);
//         requestBody.addProperty("max_tokens", 4096);
        
//         return requestBody;
//     }
    
//     private String parseGroqResponse(String responseBody) {
//         try {
//             JsonObject jsonResponse = gson.fromJson(responseBody, JsonObject.class);
            
//             if (jsonResponse.has("error")) {
//                 JsonObject error = jsonResponse.getAsJsonObject("error");
//                 String errorMessage = error.has("message") ? error.get("message").getAsString() : "Unknown error";
//                 logger.error("Groq API returned error: {}", errorMessage);
//                 return "দুঃখিত, AI সার্ভিসে সমস্যা: " + errorMessage;
//             }
            
//             if (jsonResponse.has("choices")) {
//                 JsonArray choices = jsonResponse.getAsJsonArray("choices");
                
//                 if (choices.size() > 0) {
//                     JsonObject choice = choices.get(0).getAsJsonObject();
                    
//                     if (choice.has("message")) {
//                         JsonObject message = choice.getAsJsonObject("message");
                        
//                         if (message.has("content")) {
//                             String content = message.get("content").getAsString();
                            
//                             if (!content.isEmpty()) {
//                                 return content.trim();
//                             }
//                         }
//                     }
//                 }
//             }
            
//             logger.warn("Could not parse Groq response properly. Response: {}", responseBody);
//             return "দুঃখিত, AI থেকে কোনো উত্তর পাওয়া যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।";
            
//         } catch (Exception e) {
//             logger.error("Error parsing Groq response", e);
//             return "দুঃখিত, AI এর উত্তর বুঝতে সমস্যা হচ্ছে। অনুগ্রহ করে আবার চেষ্টা করুন।";
//         }
//     }
// }




package com.example.assignment.chatbot.service;

import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.google.gson.JsonParser;
import okhttp3.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import jakarta.annotation.PostConstruct;
import java.io.IOException;
import java.util.concurrent.TimeUnit;

@Service
public class GeminiAIService {
    
    private static final Logger logger = LoggerFactory.getLogger(GeminiAIService.class);
    private static final MediaType JSON_MEDIA_TYPE = MediaType.parse("application/json; charset=utf-8");
    
    private final String apiKey;
    private final String apiUrl;
    private final String model;
    
    private final OkHttpClient client;
    
    // Constructor Injection - এটা ঠিক করা হয়েছে
    public GeminiAIService(
            @Value("${groq.api.key}") String apiKey,
            @Value("${groq.api.url}") String apiUrl,
            @Value("${groq.model}") String model
    ) {
        this.apiKey = apiKey;
        this.apiUrl = apiUrl;
        this.model = model;
        
        this.client = new OkHttpClient.Builder()
                .connectTimeout(60, TimeUnit.SECONDS)
                .readTimeout(60, TimeUnit.SECONDS)
                .writeTimeout(60, TimeUnit.SECONDS)
                .retryOnConnectionFailure(true)
                .build();
    }
    
    @PostConstruct
    public void init() {
        logger.info("🔧 Initializing Groq AI Service...");
        logger.info("📍 API URL: {}", apiUrl);
        logger.info("🤖 Model: {}", model);
        
        if (apiKey == null || apiKey.isEmpty() || apiKey.equals("your-groq-api-key-here")) {
            logger.error("❌ GROQ_API_KEY is not configured!");
            logger.error("Please set groq.api.key in application.properties");
        } else {
            logger.info("✅ API Key configured (length: {})", apiKey.length());
        }
    }
    
    public String getAIResponse(String userMessage) {
        // Validate configuration
        if (apiKey == null || apiKey.isEmpty() || apiKey.equals("your-groq-api-key-here")) {
            logger.error("❌ API key not configured");
            return "দুঃখিত, AI সেবা কনফিগার করা হয়নি। অনুগ্রহ করে GROQ_API_KEY সেট করুন।";
        }
        
        if (apiUrl == null || apiUrl.isEmpty()) {
            logger.error("❌ API URL not configured");
            return "দুঃখিত, AI সেবা কনফিগার করা হয়নি।";
        }
        
        if (model == null || model.isEmpty()) {
            logger.error("❌ Model not configured");
            return "দুঃখিত, AI সেবা কনফিগার করা হয়নি।";
        }
        
        Response response = null;
        try {
            logger.info("📤 Sending request to Groq API");
            logger.debug("URL: {}", apiUrl);
            logger.debug("Model: {}", model);
            logger.debug("Message: {}", userMessage.substring(0, Math.min(50, userMessage.length())));
            
            String systemPrompt = buildSystemPrompt();
            JsonObject requestBody = buildGroqRequestBody(systemPrompt, userMessage);
            
            logger.debug("Request body: {}", requestBody.toString());
            
            Request request = new Request.Builder()
                    .url(apiUrl)
                    .post(RequestBody.create(requestBody.toString(), JSON_MEDIA_TYPE))
                    .addHeader("Authorization", "Bearer " + apiKey)
                    .addHeader("Content-Type", "application/json")
                    .build();
            
            response = client.newCall(request).execute();
            
            logger.info("📥 Response Status: {}", response.code());
            
            if (response.isSuccessful() && response.body() != null) {
                String responseBody = response.body().string();
                logger.debug("Response body length: {} characters", responseBody.length());
                
                String aiResponse = parseGroqResponse(responseBody);
                
                if (aiResponse != null && !aiResponse.trim().isEmpty()) {
                    logger.info("✅ Successfully generated AI response");
                    return aiResponse;
                } else {
                    logger.error("❌ Empty AI response");
                    return "দুঃখিত, AI থেকে সঠিক উত্তর পাওয়া যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।";
                }
            } else {
                return handleErrorResponse(response);
            }
            
        } catch (IOException e) {
            logger.error("❌ IOException: {}", e.getMessage());
            return "দুঃখিত, ইন্টারনেট সংযোগে সমস্যা হচ্ছে। অনুগ্রহ করে আপনার ইন্টারনেট চেক করুন।";
        } catch (Exception e) {
            logger.error("❌ Unexpected error: {}", e.getMessage(), e);
            return "দুঃখিত, একটি অপ্রত্যাশিত সমস্যা হয়েছে। অনুগ্রহ করে পরে চেষ্টা করুন।";
        } finally {
            if (response != null) {
                response.close();
            }
        }
    }
    
    private String handleErrorResponse(Response response) throws IOException {
        String errorBody = response.body() != null ? response.body().string() : "No error body";
        
        logger.error("❌ Groq API Error");
        logger.error("Status Code: {}", response.code());
        logger.error("Error Body: {}", errorBody);
        
        switch (response.code()) {
            case 400:
                logger.error("Bad Request - Invalid request format");
                return "দুঃখিত, অনুরোধে সমস্যা আছে। অনুগ্রহ করে আবার চেষ্টা করুন।";
                
            case 401:
                logger.error("Unauthorized - Invalid API key");
                return "দুঃখিত, API Key সমস্যা হচ্ছে। অনুগ্রহ করে admin কে জানান।";
                
            case 404:
                logger.error("Not Found - Wrong API endpoint");
                logger.error("Current URL: {}", apiUrl);
                logger.error("Expected URL: https://api.groq.com/v1/chat/completions");
                return "দুঃখিত, API endpoint ভুল আছে। URL চেক করুন: " + apiUrl;
                
            case 429:
                logger.error("Rate Limited - Too many requests");
                return "দুঃখিত, অনেক বেশি request হয়েছে। কিছুক্ষণ পর চেষ্টা করুন।";
                
            case 500:
            case 502:
            case 503:
                logger.error("Server Error - Groq API down");
                return "দুঃখিত, AI সার্ভার সাময়িকভাবে বন্ধ আছে। কিছুক্ষণ পর চেষ্টা করুন।";
                
            default:
                return "দুঃখিত, AI সার্ভিস থেকে উত্তর পেতে সমস্যা হচ্ছে। (Error: " + response.code() + ")";
        }
    }
    
    private String buildSystemPrompt() {
        return "আপনি একজন বিশেষজ্ঞ কৃষি পরামর্শদাতা যিনি বাংলাদেশের কৃষি ও চাষাবাদ সম্পর্কে গভীর জ্ঞান রাখেন। " +
               "সবসময় বাংলায় উত্তর দিন, বন্ধুত্বপূর্ণ এবং সহায়ক ভাষা ব্যবহার করুন। " +
               "ফসল চাষ, মাটি, সার, রোগবালাই, কীটপতঙ্গ সম্পর্কে বিস্তারিত পরামর্শ দিন। " +
               "উত্তর সংক্ষিপ্ত কিন্তু তথ্যপূর্ণ রাখুন। " +
               "যদি প্রশ্ন কৃষি সম্পর্কিত না হয়, ভদ্রভাবে জানান যে আপনি শুধুমাত্র কৃষি বিষয়ে সাহায্য করতে পারেন।";
    }
    
    private JsonObject buildGroqRequestBody(String systemPrompt, String userMessage) {
        JsonObject requestBody = new JsonObject();
        requestBody.addProperty("model", model);
        
        JsonArray messages = new JsonArray();
        
        JsonObject systemMsg = new JsonObject();
        systemMsg.addProperty("role", "system");
        systemMsg.addProperty("content", systemPrompt);
        messages.add(systemMsg);
        
        JsonObject userMsg = new JsonObject();
        userMsg.addProperty("role", "user");
        userMsg.addProperty("content", userMessage);
        messages.add(userMsg);
        
        requestBody.add("messages", messages);
        requestBody.addProperty("temperature", 0.7);
        requestBody.addProperty("max_tokens", 2048);
        requestBody.addProperty("top_p", 1.0);
        requestBody.addProperty("stream", false);
        
        return requestBody;
    }
    
    private String parseGroqResponse(String responseBody) {
        try {
            JsonObject jsonResponse = JsonParser.parseString(responseBody).getAsJsonObject();
            
            if (jsonResponse.has("error")) {
                JsonObject error = jsonResponse.getAsJsonObject("error");
                String errorMessage = error.has("message") ? error.get("message").getAsString() : "Unknown error";
                String errorType = error.has("type") ? error.get("type").getAsString() : "unknown";
                
                logger.error("API Error - Type: {}, Message: {}", errorType, errorMessage);
                return "দুঃখিত, AI সার্ভিসে সমস্যা: " + errorMessage;
            }
            
            if (jsonResponse.has("choices")) {
                JsonArray choices = jsonResponse.getAsJsonArray("choices");
                
                if (choices.size() > 0) {
                    JsonObject choice = choices.get(0).getAsJsonObject();
                    
                    if (choice.has("message")) {
                        JsonObject message = choice.getAsJsonObject("message");
                        
                        if (message.has("content")) {
                            String content = message.get("content").getAsString();
                            
                            if (content != null && !content.trim().isEmpty()) {
                                return content.trim();
                            }
                        }
                    }
                }
            }
            
            logger.warn("Could not parse response properly");
            return "দুঃখিত, AI থেকে কোনো উত্তর পাওয়া যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।";
            
        } catch (Exception e) {
            logger.error("Error parsing response: {}", e.getMessage(), e);
            return "দুঃখিত, AI এর উত্তর বুঝতে সমস্যা হচ্ছে। অনুগ্রহ করে আবার চেষ্টা করুন।";
        }
    }
}