package com.example.assignment.config;

import lombok.extern.slf4j.Slf4j;
import org.springframework.context.annotation.Configuration;
import org.springframework.messaging.simp.config.ChannelRegistration;
import org.springframework.messaging.simp.config.MessageBrokerRegistry;
import org.springframework.web.socket.config.annotation.EnableWebSocketMessageBroker;
import org.springframework.web.socket.config.annotation.StompEndpointRegistry;
import org.springframework.web.socket.config.annotation.WebSocketMessageBrokerConfigurer;
import org.springframework.web.socket.config.annotation.WebSocketTransportRegistration;

/**
 * WebSocket Configuration for Multi-User Concurrent Chat
 * Farmers & Experts Real-Time Communication
 * Enables thread pool for STOMP message handling
 */
@Configuration
@EnableWebSocketMessageBroker
@Slf4j
public class WebSocketConfig implements WebSocketMessageBrokerConfigurer {
    
    /**
     * Configure message broker with threading support
     * Enables concurrent message delivery
     */
    @Override
    public void configureMessageBroker(MessageBrokerRegistry config) {
        // Enable SimpleBroker with thread pool for message delivery
        // /topic - Broadcast messages
        // /queue - Point-to-point messages
        config.enableSimpleBroker("/topic", "/queue");
        
        // Set application destination prefix for @MessageMapping
        config.setApplicationDestinationPrefixes("/app");
        
        // Enable user-specific messages (/user/{userId}/queue/...)
        config.setUserDestinationPrefix("/user");
        
        log.info("✅ Message Broker Configured:");
        log.info("   🎯 SimpleBroker enabled for /topic, /queue");
        log.info("   👤 User-specific messaging enabled");
        log.info("   📦 Application prefix: /app");
    }
    
    /**
     * Configure client inbound channel with threading
     * Handles incoming WebSocket messages with thread pool
     */
    @Override
    public void configureClientInboundChannel(ChannelRegistration registration) {
        // Configure executor with thread pool for message processing
        registration.taskExecutor()
                .corePoolSize(Runtime.getRuntime().availableProcessors() * 2)
                .maxPoolSize(Runtime.getRuntime().availableProcessors() * 4)
                .queueCapacity(500);
        
        log.info("✅ Client Inbound Channel Configured with Thread Pool:");
        log.info("   📊 Core threads: {}", Runtime.getRuntime().availableProcessors() * 2);
        log.info("   📈 Max threads: {}", Runtime.getRuntime().availableProcessors() * 4);
        log.info("   🎯 Queue capacity: 500");
    }
    
    /**
     * Configure client outbound channel with threading
     * Handles outgoing WebSocket messages with thread pool
     */
    @Override
    public void configureClientOutboundChannel(ChannelRegistration registration) {
        // Configure executor with thread pool for message delivery
        registration.taskExecutor()
                .corePoolSize(Runtime.getRuntime().availableProcessors() * 2)
                .maxPoolSize(Runtime.getRuntime().availableProcessors() * 4)
                .queueCapacity(1000);
        
        log.info("✅ Client Outbound Channel Configured with Thread Pool:");
        log.info("   📊 Core threads: {}", Runtime.getRuntime().availableProcessors() * 2);
        log.info("   📈 Max threads: {}", Runtime.getRuntime().availableProcessors() * 4);
        log.info("   🎯 Queue capacity: 1000");
    }
    
    /**
     * Configure WebSocket transport settings
     */
    @Override
    public void configureWebSocketTransport(WebSocketTransportRegistration registration) {
        registration.setMessageSizeLimit(128 * 1024);      // 128KB max message
        registration.setSendTimeLimit(20 * 1000);          // 20 seconds timeout
        registration.setSendBufferSizeLimit(512 * 1024);   // 512KB buffer
        
        log.info("✅ WebSocket Transport Configured:");
        log.info("   📨 Message size limit: 128KB");
        log.info("   ⏱️ Send timeout: 20s");
        log.info("   🔋 Buffer size: 512KB");
    }
    
    /**
     * Register STOMP endpoints
     * /ws - Main WebSocket endpoint for Farmer-Expert chat
     */
    @Override
    public void registerStompEndpoints(StompEndpointRegistry registry) {
        registry.addEndpoint("/ws")
                .setAllowedOriginPatterns("*")  // Allow all origins for development
                .withSockJS()
                .setHeartbeatTime(4000)         // Heartbeat every 4 seconds
                .setDisconnectDelay(5000);      // Wait 5 seconds before closing
        
        // Native WebSocket support (without SockJS fallback)
        registry.addEndpoint("/ws")
                .setAllowedOriginPatterns("*");
        
        log.info("✅ STOMP Endpoints Registered:");
        log.info("   🔗 WebSocket: ws://localhost:8080/ws");
        log.info("   💓 Heartbeat: 4000ms");
        log.info("   📡 SockJS fallback: Enabled");
        log.info("   ✨ Ready for Farmer-Expert real-time chat!");
    }
}
