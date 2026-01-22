package com.example.assignment.chatbot.controller;

import com.example.assignment.chatbot.model.ChatRequest;
import com.example.assignment.chatbot.model.ChatResponse;
import com.example.assignment.chatbot.service.GeminiAIService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class ChatbotController {
    
    private static final Logger logger = LoggerFactory.getLogger(ChatbotController.class);
    private static final int MAX_MESSAGE_LENGTH = 5000;
    
    @Autowired
    private GeminiAIService geminiAIService;
    
    @GetMapping(value = "/health", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<ChatResponse> health() {
        logger.info("✅ Health check request received");
        ChatResponse response = new ChatResponse("✅ সার্ভার চলছে!");
        return ResponseEntity.ok(response);
    }
    
    @PostMapping(value = "/chat", 
                 consumes = MediaType.APPLICATION_JSON_VALUE,
                 produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<ChatResponse> chat(@RequestBody ChatRequest request) {
        
        logger.info("📩 Received chat request");
        
        // Validate request
        if (request == null || request.getMessage() == null) {
            logger.warn("⚠️ Null request or message");
            return ResponseEntity.badRequest()
                .body(new ChatResponse("দয়া করে একটি প্রশ্ন লিখুন।"));
        }
        
        String userMessage = request.getMessage().trim();
        logger.info("📝 User message: {}", userMessage.substring(0, Math.min(50, userMessage.length())) + "...");
        
        // Check empty message
        if (userMessage.isEmpty()) {
            logger.warn("⚠️ Empty message after trim");
            return ResponseEntity.badRequest()
                .body(new ChatResponse("দয়া করে একটি প্রশ্ন লিখুন।"));
        }
        
        // Check message length
        if (userMessage.length() > MAX_MESSAGE_LENGTH) {
            logger.warn("⚠️ Message too long: {} characters", userMessage.length());
            return ResponseEntity.badRequest()
                .body(new ChatResponse("দুঃখিত, আপনার প্রশ্ন অনেক বড়। অনুগ্রহ করে ছোট করে জিজ্ঞাসা করুন।"));
        }
        
        try {
            logger.debug("🔄 Calling AI service...");
            String aiResponse = geminiAIService.getAIResponse(userMessage);
            
            logger.info("✅ Successfully generated AI response (length: {})", aiResponse.length());
            return ResponseEntity.ok(new ChatResponse(aiResponse));
            
        } catch (Exception e) {
            logger.error("❌ Error processing chat request: {}", e.getMessage(), e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(new ChatResponse("দুঃখিত, সার্ভারে সমস্যা হচ্ছে। অনুগ্রহ করে পরে চেষ্টা করুন।"));
        }
    }
    
    @GetMapping(value = "/test", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<ChatResponse> test() {
        logger.info("🧪 Test endpoint called");
        
        try {
            String testResponse = geminiAIService.getAIResponse("হ্যালো, আপনি কি আমাকে সাহায্য করতে পারবেন?");
            
            if (testResponse == null || testResponse.trim().isEmpty()) {
                logger.error("❌ Test failed - empty response");
                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ChatResponse("❌ টেস্ট ব্যর্থ হয়েছে। AI সার্ভিস চেক করুন।"));
            }
            
            logger.info("✅ Test successful");
            return ResponseEntity.ok(new ChatResponse(testResponse));
            
        } catch (Exception e) {
            logger.error("❌ Test endpoint failed: {}", e.getMessage(), e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(new ChatResponse("❌ টেস্ট ব্যর্থ হয়েছে। Error: " + e.getMessage()));
        }
    }
    
    @GetMapping(value = "/status", produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<ChatResponse> status() {
        logger.info("📊 Status check request");
        return ResponseEntity.ok(
            new ChatResponse("🤖 কৃষি চ্যাটবট সার্ভিস চালু আছে। আপনি যেকোনো কৃষি সংক্রান্ত প্রশ্ন করতে পারেন।")
        );
    }
    
    @ExceptionHandler(Exception.class)
    public ResponseEntity<ChatResponse> handleException(Exception e) {
        logger.error("❌ Unhandled exception in controller: {}", e.getMessage(), e);
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
            .body(new ChatResponse("দুঃখিত, একটি অপ্রত্যাশিত সমস্যা হয়েছে। অনুগ্রহ করে পরে চেষ্টা করুন।"));
    }
}