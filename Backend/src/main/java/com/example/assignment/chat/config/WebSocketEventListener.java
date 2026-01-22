package com.example.assignment.chat.config;

import lombok.extern.slf4j.Slf4j;
import org.springframework.context.event.EventListener;
import org.springframework.messaging.simp.stomp.StompHeaderAccessor;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.messaging.SessionConnectedEvent;
import org.springframework.web.socket.messaging.SessionDisconnectEvent;
import org.springframework.web.socket.messaging.SessionSubscribeEvent;

/**
 * WebSocket Event Listener
 * Monitors WebSocket connections, disconnections, and subscriptions
 * 
 * File Location: Backend/src/main/java/com/example/assignment/chat/config/WebSocketEventListener.java
 */
@Component
@Slf4j
public class WebSocketEventListener {
    
    @EventListener
    public void handleWebSocketConnectListener(SessionConnectedEvent event) {
        StompHeaderAccessor headerAccessor = StompHeaderAccessor.wrap(event.getMessage());
        String sessionId = headerAccessor.getSessionId();
        
        log.info("✅ WebSocket CONNECTED - Session ID: {}", sessionId);
        log.info("Connection details: {}", headerAccessor);
    }
    
    @EventListener
    public void handleWebSocketDisconnectListener(SessionDisconnectEvent event) {
        StompHeaderAccessor headerAccessor = StompHeaderAccessor.wrap(event.getMessage());
        String sessionId = headerAccessor.getSessionId();
        
        log.info("❌ WebSocket DISCONNECTED - Session ID: {}", sessionId);
        
        // Get user ID from session attributes if available
        Long userId = (Long) headerAccessor.getSessionAttributes().get("userId");
        if (userId != null) {
            log.info("User {} disconnected", userId);
            // You can broadcast offline status here if needed
        }
    }
    
    @EventListener
    public void handleWebSocketSubscribeListener(SessionSubscribeEvent event) {
        StompHeaderAccessor headerAccessor = StompHeaderAccessor.wrap(event.getMessage());
        String sessionId = headerAccessor.getSessionId();
        String destination = headerAccessor.getDestination();
        
        log.info("📡 WebSocket SUBSCRIPTION - Session: {}, Destination: {}", 
                 sessionId, destination);
    }
}