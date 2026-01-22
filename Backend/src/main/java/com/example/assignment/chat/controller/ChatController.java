package com.example.assignment.chat.controller;

import com.example.assignment.auth.entity.User;
import com.example.assignment.chat.dto.ChatMessageDto;
import com.example.assignment.chat.service.ChatService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.UUID;

/**
 * REST Controller for Chat Operations
 * WebSocket handlers are in WebSocketChatController.java
 */
@RestController
@RequestMapping("/api/chat")
@RequiredArgsConstructor
@Slf4j
public class ChatController {
    
    private final ChatService chatService;
    
    /**
     * Helper method to get userId from authentication principal
     * Falls back to default user ID 1 for testing when no authentication
     */
    private Long getUserId(@AuthenticationPrincipal Object principal) {
        if (principal instanceof User) {
            return ((User) principal).getId();
        } else if (principal instanceof Long) {
            return (Long) principal;
        } else {
            log.warn("No authenticated user found, using default userId: 1");
            return 1L; // Default user for testing
        }
    }
    
    // REST API endpoints
    @GetMapping("/messages/{userId}")
    public ResponseEntity<List<ChatMessageDto>> getConversation(
            @PathVariable Long userId,
            @AuthenticationPrincipal Object principal) {
        
        Long currentUserId = getUserId(principal);
        log.info("Getting conversation between user {} and {}", currentUserId, userId);
        List<ChatMessageDto> messages = chatService.getConversation(currentUserId, userId);
        return ResponseEntity.ok(messages);
    }
    
    @GetMapping("/messages/recent")
    public ResponseEntity<List<ChatMessageDto>> getRecentConversations(
            @AuthenticationPrincipal Object principal) {
        
        Long userId = getUserId(principal);
        List<ChatMessageDto> messages = chatService.getRecentConversations(userId);
        return ResponseEntity.ok(messages);
    }
    
    @PostMapping("/messages")
    public ResponseEntity<ChatMessageDto> sendMessage(
            @RequestBody ChatMessageDto chatMessageDto,
            @AuthenticationPrincipal Object principal) {
        
        // Set current user as sender
        Long currentUserId = getUserId(principal);
        if (chatMessageDto.getSenderId() == null) {
            chatMessageDto.setSenderId(currentUserId);
        }
        
        ChatMessageDto savedMessage = chatService.saveMessage(chatMessageDto);
        return ResponseEntity.ok(savedMessage);
    }
    
    @PutMapping("/messages/{messageId}/read")
    public ResponseEntity<Map<String, Object>> markAsRead(
            @PathVariable UUID messageId,
            @AuthenticationPrincipal Object principal) {
        
        Long userId = getUserId(principal);
        chatService.markAsRead(messageId, userId);
        return ResponseEntity.ok(Map.of(
            "success", true,
            "message", "Message marked as read"
        ));
    }
    
    @PutMapping("/messages/read")
    public ResponseEntity<Map<String, Object>> markMultipleAsRead(
            @RequestBody List<UUID> messageIds,
            @AuthenticationPrincipal Object principal) {
        
        Long userId = getUserId(principal);
        chatService.markMultipleAsRead(messageIds, userId);
        
        return ResponseEntity.ok(Map.of(
            "success", true,
            "message", "Messages marked as read",
            "count", messageIds.size()
        ));
    }
    
    @DeleteMapping("/messages/{messageId}")
    public ResponseEntity<Void> deleteMessage(
            @PathVariable UUID messageId,
            @AuthenticationPrincipal Object principal) {
        
        Long userId = getUserId(principal);
        chatService.deleteMessage(messageId, userId);
        return ResponseEntity.ok().build();
    }
    
    @GetMapping("/messages/unread/count")
    public ResponseEntity<Long> getUnreadCount(@AuthenticationPrincipal Object principal) {
        
        Long userId = getUserId(principal);
        Long count = chatService.getUnreadCount(userId);
        return ResponseEntity.ok(count);
    }
    
    @GetMapping("/messages/{userId}/unread")
    public ResponseEntity<Long> getUnreadCountFromUser(
            @PathVariable Long userId,
            @AuthenticationPrincipal Object principal) {
        
        Long currentUserId = getUserId(principal);
        Long count = chatService.getUnreadCountFromSender(currentUserId, userId);
        return ResponseEntity.ok(count);
    }
    
    @PostMapping("/online/{isOnline}")
    public ResponseEntity<Void> updateOnlineStatus(
            @PathVariable Boolean isOnline,
            @AuthenticationPrincipal Object principal) {
        
        Long userId = getUserId(principal);
        chatService.sendOnlineStatus(userId, isOnline);
        return ResponseEntity.ok().build();
    }
    
    // Health check endpoint
    @GetMapping("/health")
    public ResponseEntity<String> healthCheck() {
        log.info("Health check called");
        return ResponseEntity.ok("Chat service is running");
    }
}