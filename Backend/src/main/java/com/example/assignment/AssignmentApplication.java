package com.example.assignment;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.security.servlet.SecurityAutoConfiguration;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;
import org.springframework.scheduling.annotation.EnableAsync;
import org.springframework.boot.autoconfigure.domain.EntityScan;

@SpringBootApplication(exclude = {SecurityAutoConfiguration.class})
@EnableAsync
@ComponentScan(basePackages = {"com.example.assignment", "com.example.controller", "com.example.service", "com.example.model", "com.example.config", "com.example.repository"})
@EnableJpaRepositories(basePackages = {"com.example.assignment.repository", "com.example.assignment.auth.repository", "com.example.assignment.chat.repository", "com.example.assignment.notification.repository", "com.example.repository"})
@EntityScan(basePackages = {"com.example.assignment", "com.example.model"})
public class AssignmentApplication {
    public static void main(String[] args) {
        SpringApplication.run(AssignmentApplication.class, args);
        
        System.out.println("\n");
        System.out.println("╔════════════════════════════════════════════════════════════╗");
        System.out.println("║     🌾 Agriculture Chat System with Threading Support 🌾     ║");
        System.out.println("╚════════════════════════════════════════════════════════════╝\n");
        
        System.out.println("✅ System Started Successfully!");
        System.out.println("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");
        
        System.out.println("📡 ENDPOINTS:");
        System.out.println("   🔗 WebSocket: ws://localhost:8080/ws");
        System.out.println("   💬 Chat API: http://localhost:8080/api/chat");
        System.out.println("   🩺 Health: http://localhost:8080/api/health");
        System.out.println("   🔍 API: http://localhost:8080/api\n");
        
        System.out.println("⚙️  THREADING CONFIGURATION:");
        System.out.println("   🧵 Chat Thread Pool: Enabled");
        System.out.println("   🧵 WebSocket Thread Pool: Enabled");
        System.out.println("   🧵 Notification Thread Pool: Enabled");
        System.out.println("   🔄 Async Operations: Enabled\n");
        
        System.out.println("🔐 SECURITY: Disabled (for development)\n");
        
        System.out.println("📋 FEATURES:");
        System.out.println("   ✓ Multi-user concurrent chat");
        System.out.println("   ✓ Real-time WebSocket messaging");
        System.out.println("   ✓ Thread-safe session management");
        System.out.println("   ✓ Async message processing");
        System.out.println("   ✓ Concurrent notification delivery");
        System.out.println("   ✓ Read receipts & typing indicators");
        System.out.println("   ✓ Online status tracking\n");
        
        System.out.println("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
        System.out.println("🚀 Ready for farmer-expert concurrent chat sessions!");
        System.out.println("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");
    }
}

// // package com.example.assignment.chatbot;

// // import org.springframework.stereotype.Component;

// // @Component
// // public class AgriChatbotApplication {
    
// // }
// package com.example.assignment.chatbot;

// import org.springframework.boot.SpringApplication;
// import org.springframework.boot.autoconfigure.SpringBootApplication;

// @SpringBootApplication
// public class AgriChatbotApplication {
    
//     public static void main(String[] args) {
//         SpringApplication.run(AgriChatbotApplication.class, args);
//         System.out.println("🚀 Agriculture Chatbot Server Started Successfully!");
//         System.out.println("📍 Server running on: http://localhost:8080");
//         System.out.println("🔍 Health Check: http://localhost:8080/api/health");
//         System.out.println("💬 Chat Endpoint: http://localhost:8080/api/chat");
//     }
// }




// /* 
// mvn clean install -DskipTests
// mvn spring-boot:run
// mvn clean
// mvn compile
// mvn spring-boot:run

// # অথবা IDE (IntelliJ/Eclipse) থেকে AgriChatbotApplication.java run করুন

// */


/*
admin: 


expert: kaisa@gmail.com
        kaisa1234

farmer : rohim@gmail.com
rohim1234

*/


