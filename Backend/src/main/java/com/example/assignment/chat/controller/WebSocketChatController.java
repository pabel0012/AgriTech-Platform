package com.example.assignment.chat.controller;

import com.example.assignment.chat.dto.ChatMessageDto;
import com.example.assignment.chat.dto.ChatNotificationDto;
import com.example.assignment.chat.service.ChatService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.messaging.simp.SimpMessageHeaderAccessor;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;

/**
 * WebSocket Controller for Real-time Chat with Threading Support
 * Handles concurrent WebSocket connections with thread pools
 */
@Controller
@RequiredArgsConstructor
@Slf4j
public class WebSocketChatController {
    
    private final ChatService chatService;
    private final SimpMessagingTemplate messagingTemplate;
    
    /**
     * Handle incoming chat messages with async processing & WebSocket broadcast
     * Client sends to: /app/chat.sendMessage
     * Server broadcasts to: /user/{receiverId}/queue/messages + /topic/conversations
     * Uses thread pool for non-blocking execution
     */
    @MessageMapping("/chat.sendMessage")
    public void sendMessage(@Payload ChatMessageDto chatMessageDto) {
        try {
            long startTime = System.currentTimeMillis();
            log.info("📨 [WebSocket] Received message from {} to {} (Thread: {})", 
                    chatMessageDto.getSenderId(), 
                    chatMessageDto.getReceiverId(),
                    Thread.currentThread().getName());
            
            // Save message asynchronously with broadcasting
            chatService.saveMessageAsync(chatMessageDto)
                    .thenAccept(savedMessage -> {
                        // 🔥 Broadcast message to receiver's queue
                        messagingTemplate.convertAndSendToUser(
                                savedMessage.getReceiverId().toString(),
                                "/queue/messages",
                                savedMessage
                        );
                        
                        // 🔥 Broadcast to inbox list for both sender and receiver
                        messagingTemplate.convertAndSend(
                                "/topic/conversations",
                                savedMessage
                        );
                        
                        long duration = System.currentTimeMillis() - startTime;
                        log.info("✅ [WebSocket] Message saved & broadcast in {} ms (Thread: {})", 
                                duration, Thread.currentThread().getName());
                    })
                    .exceptionally(e -> {
                        log.error("❌ Error sending message: {}", e.getMessage(), e);
                        sendErrorNotification(chatMessageDto.getSenderId(), e.getMessage());
                        return null;
                    });
            
        } catch (Exception e) {
            log.error("❌ Error in message handler: {}", e.getMessage(), e);
            sendErrorNotification(chatMessageDto.getSenderId(), "Error processing message");
        }
    }
    
    /**
     * Handle online status updates with async broadcasting
     * Client sends to: /app/chat.updateOnlineStatus
     * Server broadcasts to: /topic/online
     */
    @MessageMapping("/chat.updateOnlineStatus")
    @SendTo("/topic/online")
    public ChatNotificationDto updateOnlineStatus(
            @Payload ChatNotificationDto notification,
            SimpMessageHeaderAccessor headerAccessor) {
        
        try {
            Boolean isOnline = notification.getIsOnline();
            log.info("👤 User {} is now {} (Thread: {})", 
                    notification.getUserId(), 
                    (isOnline != null && isOnline) ? "ONLINE" : "OFFLINE",
                    Thread.currentThread().getName());
            
            // Store session ID if user is coming online
            if (isOnline != null && isOnline) {
                String sessionId = headerAccessor.getSessionId();
                log.info("📍 Session ID: {} for user {}", sessionId, notification.getUserId());
            }
            
            // Send online status asynchronously
            chatService.sendOnlineStatus(notification.getUserId(), 
                    isOnline != null ? isOnline : false);
            
            return notification;
            
        } catch (Exception e) {
            log.error("❌ Error updating online status: {}", e.getMessage(), e);
            return notification;
        }
    }
    
    /**
     * Handle typing indicators with async notification
     * Client sends to: /app/chat.typing
     * Server broadcasts to: /user/{receiverId}/queue/typing
     */
    @MessageMapping("/chat.typing")
    public void handleTyping(@Payload ChatNotificationDto notification) {
        try {
            log.debug("⌨️ User {} is typing to {} (Thread: {})", 
                    notification.getUserId(), 
                    notification.getReceiverId(),
                    Thread.currentThread().getName());
            
            // Send typing notification asynchronously
            chatService.sendTypingNotification(
                    notification.getUserId(),
                    notification.getReceiverId(),
                    notification.getSenderName(),
                    true
            );
            
        } catch (Exception e) {
            log.error("❌ Error handling typing indicator: {}", e.getMessage(), e);
        }
    }
    
    /**
     * Handle marking message as read with async execution
     * Client sends to: /app/chat.markAsRead
     */
    @MessageMapping("/chat.markAsRead")
    public void markAsRead(@Payload ChatNotificationDto notification) {
        try {
            log.debug("👁️ Marking message {} as read by user {} (Thread: {})", 
                    notification.getMessageId(),
                    notification.getUserId(),
                    Thread.currentThread().getName());
            
            // Mark message as read asynchronously
            chatService.markAsReadAsync(notification.getMessageId(), notification.getUserId())
                    .exceptionally(e -> {
                        log.error("❌ Error marking message as read: {}", e.getMessage());
                        return null;
                    });
            
        } catch (Exception e) {
            log.error("❌ Error in markAsRead handler: {}", e.getMessage(), e);
        }
    }
    
    /**
     * Handle stop typing indicator
     * Client sends to: /app/chat.stopTyping
     */
    @MessageMapping("/chat.stopTyping")
    public void handleStopTyping(@Payload ChatNotificationDto notification) {
        try {
            log.debug("⏹️ User {} stopped typing (Thread: {})", 
                    notification.getUserId(),
                    Thread.currentThread().getName());
            
            // Send stop typing notification asynchronously
            chatService.sendTypingNotification(
                    notification.getUserId(),
                    notification.getReceiverId(),
                    notification.getSenderName(),
                    false
            );
            
        } catch (Exception e) {
            log.error("❌ Error handling stop typing: {}", e.getMessage(), e);
        }
    }
    
    /**
     * Send error notification to user
     */
    private void sendErrorNotification(Long userId, String errorMessage) {
        try {
            ChatNotificationDto errorNotification = ChatNotificationDto.builder()
                    .type(ChatNotificationDto.NotificationType.SYSTEM)
                    .content(errorMessage)
                    .timestamp(java.time.LocalDateTime.now())
                    .build();
            
            messagingTemplate.convertAndSendToUser(
                    userId.toString(),
                    "/queue/errors",
                    errorNotification
            );
        } catch (Exception e) {
            log.error("❌ Error sending error notification: {}", e.getMessage());
        }
    }
}
