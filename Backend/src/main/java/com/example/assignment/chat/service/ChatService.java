package com.example.assignment.chat.service;

import com.example.assignment.chat.dto.ChatMessageDto;
import com.example.assignment.chat.dto.ChatNotificationDto;
import com.example.assignment.chat.entity.ChatMessage;
import com.example.assignment.chat.repository.ChatMessageRepository;
import com.example.assignment.auth.entity.User;
import com.example.assignment.auth.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.concurrent.CompletableFuture;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class ChatService {
    
    private final ChatMessageRepository chatMessageRepository;
    private final SimpMessagingTemplate messagingTemplate;
    private final UserRepository userRepository;  // ADDED: For fetching user details
    
    /**
     * Async method to save message with non-blocking execution
     * Executes in thread pool to handle concurrent messages
     */
    @Transactional
    @Async("chatThreadPoolExecutor")
    public CompletableFuture<ChatMessageDto> saveMessageAsync(ChatMessageDto chatMessageDto) {
        try {
            long startTime = System.currentTimeMillis();
            
            ChatMessage message = ChatMessage.builder()
                    .senderId(chatMessageDto.getSenderId())
                    .senderName(chatMessageDto.getSenderName())
                    .senderRole(chatMessageDto.getSenderRole())
                    .receiverId(chatMessageDto.getReceiverId())
                    .receiverName(chatMessageDto.getReceiverName())
                    .receiverRole(chatMessageDto.getReceiverRole())
                    .content(chatMessageDto.getContent())
                    .messageType(chatMessageDto.getMessageType())
                    .fileUrl(chatMessageDto.getFileUrl())
                    .fileName(chatMessageDto.getFileName())
                    .fileSize(chatMessageDto.getFileSize())
                    .status(chatMessageDto.getStatus())
                    .metadata(chatMessageDto.getMetadata())
                    .replyTo(chatMessageDto.getReplyTo())
                    .build();
            
            message = chatMessageRepository.save(message);
            
            // Send notification asynchronously
            sendNotificationAsync(message);
            
            long duration = System.currentTimeMillis() - startTime;
            log.debug("✅ Message saved async in {} ms", duration);
            
            return CompletableFuture.completedFuture(convertToDto(message));
            
        } catch (Exception e) {
            log.error("❌ Error saving message async: {}", e.getMessage(), e);
            return CompletableFuture.failedFuture(e);
        }
    }
    
    /**
     * Synchronous method for backward compatibility
     */
    @Transactional
    public ChatMessageDto saveMessage(ChatMessageDto chatMessageDto) {
        try {
            long startTime = System.currentTimeMillis();
            
            ChatMessage message = ChatMessage.builder()
                    .senderId(chatMessageDto.getSenderId())
                    .senderName(chatMessageDto.getSenderName())
                    .senderRole(chatMessageDto.getSenderRole())
                    .receiverId(chatMessageDto.getReceiverId())
                    .receiverName(chatMessageDto.getReceiverName())
                    .receiverRole(chatMessageDto.getReceiverRole())
                    .content(chatMessageDto.getContent())
                    .messageType(chatMessageDto.getMessageType())
                    .fileUrl(chatMessageDto.getFileUrl())
                    .fileName(chatMessageDto.getFileName())
                    .fileSize(chatMessageDto.getFileSize())
                    .status(chatMessageDto.getStatus())
                    .metadata(chatMessageDto.getMetadata())
                    .replyTo(chatMessageDto.getReplyTo())
                    .build();
            
            message = chatMessageRepository.save(message);
            
            // Send notification asynchronously to prevent blocking
            sendNotificationAsync(message);
            
            long duration = System.currentTimeMillis() - startTime;
            log.debug("✅ Message saved in {} ms", duration);
            
            return convertToDto(message);
            
        } catch (Exception e) {
            log.error("❌ Error saving message: {}", e.getMessage(), e);
            throw new RuntimeException("Failed to save message", e);
        }
    }
    
    /**
     * Async method to get conversation with non-blocking execution
     */
    @Transactional(readOnly = true)
    @Async("chatThreadPoolExecutor")
    public CompletableFuture<List<ChatMessageDto>> getConversationAsync(Long user1Id, Long user2Id) {
        try {
            log.debug("🔍 Fetching conversation between {} and {}", user1Id, user2Id);
            
            List<ChatMessageDto> messages = chatMessageRepository.findConversation(user1Id, user2Id)
                    .stream()
                    .map(this::convertToDto)
                    .collect(Collectors.toList());
            
            log.debug("✅ Retrieved {} messages", messages.size());
            return CompletableFuture.completedFuture(messages);
            
        } catch (Exception e) {
            log.error("❌ Error fetching conversation: {}", e.getMessage(), e);
            return CompletableFuture.failedFuture(e);
        }
    }
    
    /**
     * Synchronous method for backward compatibility
     */
    @Transactional(readOnly = true)
    public List<ChatMessageDto> getConversation(Long user1Id, Long user2Id) {
        return chatMessageRepository.findConversation(user1Id, user2Id)
                .stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }
    
    /**
     * Async method to get recent conversations (filtered for Messenger UI)
     * Excludes conversations where current user is talking to themselves
     * Groups by conversation partner
     */
    @Transactional(readOnly = true)
    @Async("chatThreadPoolExecutor")
    public CompletableFuture<List<ChatMessageDto>> getRecentConversationsAsync(Long userId) {
        try {
            log.debug("🔍 Fetching recent conversations for user {} (filtered)", userId);
            
            List<ChatMessageDto> messages = chatMessageRepository.findRecentConversations(userId)
                    .stream()
                    .filter(msg -> {
                        try {
                            // 🔥 Filter: Exclude if both sender and receiver is the same user
                            Long partnerId = msg.getSenderId().equals(userId) ? msg.getReceiverId() : msg.getSenderId();
                            String partnerRole = msg.getSenderId().equals(userId) ? msg.getReceiverRole() : msg.getSenderRole();
                            
                            // Also exclude ADMIN users from conversation list (safe null check)
                            boolean isNotSelf = !partnerId.equals(userId);
                            boolean isNotAdmin = partnerRole == null || !partnerRole.equals("ADMIN");
                            
                            return isNotSelf && isNotAdmin;
                        } catch (Exception e) {
                            log.warn("Error filtering conversation: {}", e.getMessage());
                            return true; // Include message if filter fails
                        }
                    })
                    .map(this::convertToDto)
                    .collect(Collectors.toList());
            
            log.debug("✅ Retrieved {} recent conversations (filtered)", messages.size());
            return CompletableFuture.completedFuture(messages);
            
        } catch (Exception e) {
            log.error("❌ Error fetching recent conversations: {}", e.getMessage(), e);
            return CompletableFuture.failedFuture(e);
        }
    }
    
    /**
     * Synchronous method for backward compatibility (filtered for Messenger UI)
     * Excludes: 1. Self-conversations 2. ADMIN users
     */
    @Transactional(readOnly = true)
    public List<ChatMessageDto> getRecentConversations(Long userId) {
        return chatMessageRepository.findRecentConversations(userId)
                .stream()
                .filter(msg -> {
                    try {
                        // 🔥 Filter: Exclude if both sender and receiver is the same user
                        Long partnerId = msg.getSenderId().equals(userId) ? msg.getReceiverId() : msg.getSenderId();
                        String partnerRole = msg.getSenderId().equals(userId) ? msg.getReceiverRole() : msg.getSenderRole();
                        
                        // Also exclude ADMIN users from conversation list (safe null check)
                        boolean isNotSelf = !partnerId.equals(userId);
                        boolean isNotAdmin = partnerRole == null || !partnerRole.equals("ADMIN");
                        
                        return isNotSelf && isNotAdmin;
                    } catch (Exception e) {
                        log.warn("Error filtering conversation: {}", e.getMessage());
                        return true; // Include message if filter fails
                    }
                })
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }
    
    /**
     * Async method to mark message as read
     */
    @Transactional
    @Async("chatThreadPoolExecutor")
    public CompletableFuture<Void> markAsReadAsync(UUID messageId, Long userId) {
        try {
            chatMessageRepository.findById(messageId).ifPresent(message -> {
                if (message.getReceiverId().equals(userId)) {
                    message.markAsRead();
                    chatMessageRepository.save(message);
                    log.debug("✅ Message {} marked as read by user {}", messageId, userId);
                    
                    // Send read receipt asynchronously
                    sendReadReceiptAsync(message);
                }
            });
            return CompletableFuture.completedFuture(null);
            
        } catch (Exception e) {
            log.error("❌ Error marking message as read: {}", e.getMessage(), e);
            return CompletableFuture.failedFuture(e);
        }
    }
    
    /**
     * Synchronous method for backward compatibility
     */
    @Transactional
    public void markAsRead(UUID messageId, Long userId) {
        chatMessageRepository.findById(messageId).ifPresent(message -> {
            if (message.getReceiverId().equals(userId)) {
                message.markAsRead();
                chatMessageRepository.save(message);
                
                // Send read receipt asynchronously to prevent blocking
                sendReadReceiptAsync(message);
            }
        });
    }
    
    /**
     * Async method to mark multiple messages as read
     */
    @Transactional
    @Async("chatThreadPoolExecutor")
    public CompletableFuture<Void> markMultipleAsReadAsync(List<UUID> messageIds, Long userId) {
        try {
            log.debug("🔄 Marking {} messages as read for user {}", messageIds.size(), userId);
            messageIds.forEach(messageId -> {
                try {
                    chatMessageRepository.findById(messageId).ifPresent(message -> {
                        if (message.getReceiverId().equals(userId)) {
                            message.markAsRead();
                            chatMessageRepository.save(message);
                        }
                    });
                } catch (Exception e) {
                    log.error("❌ Error marking message {} as read: {}", messageId, e.getMessage());
                }
            });
            return CompletableFuture.completedFuture(null);
            
        } catch (Exception e) {
            log.error("❌ Error marking multiple messages as read: {}", e.getMessage(), e);
            return CompletableFuture.failedFuture(e);
        }
    }
    
    /**
     * Synchronous method for backward compatibility
     */
    @Transactional
    public void markMultipleAsRead(List<UUID> messageIds, Long userId) {
        messageIds.forEach(messageId -> markAsRead(messageId, userId));
    }
    
    /**
     * Async method to delete message
     */
    @Transactional
    @Async("chatThreadPoolExecutor")
    public CompletableFuture<Void> deleteMessageAsync(UUID messageId, Long userId) {
        try {
            chatMessageRepository.findById(messageId).ifPresent(message -> {
                message.softDelete(userId);
                chatMessageRepository.save(message);
                log.debug("✅ Message {} deleted by user {}", messageId, userId);
                
                // Send delete notification asynchronously
                sendDeleteNotificationAsync(message);
            });
            return CompletableFuture.completedFuture(null);
            
        } catch (Exception e) {
            log.error("❌ Error deleting message: {}", e.getMessage(), e);
            return CompletableFuture.failedFuture(e);
        }
    }
    
    /**
     * Synchronous method for backward compatibility
     */
    @Transactional
    public void deleteMessage(UUID messageId, Long userId) {
        chatMessageRepository.findById(messageId).ifPresent(message -> {
            message.softDelete(userId);
            chatMessageRepository.save(message);
            
            // Send delete notification asynchronously
            sendDeleteNotificationAsync(message);
        });
    }
    
    @Transactional(readOnly = true)
    public Long getUnreadCount(Long userId) {
        return (long) chatMessageRepository.findByReceiverIdAndIsReadFalseAndIsDeletedFalse(userId).size();
    }
    
    /**
     * Async method to get unread count
     */
    @Transactional(readOnly = true)
    @Async("chatThreadPoolExecutor")
    public CompletableFuture<Long> getUnreadCountAsync(Long userId) {
        try {
            Long count = (long) chatMessageRepository.findByReceiverIdAndIsReadFalseAndIsDeletedFalse(userId).size();
            log.debug("✅ Unread count for user {}: {}", userId, count);
            return CompletableFuture.completedFuture(count);
            
        } catch (Exception e) {
            log.error("❌ Error getting unread count: {}", e.getMessage(), e);
            return CompletableFuture.failedFuture(e);
        }
    }
    
    @Transactional(readOnly = true)
    public Long getUnreadCountFromSender(Long receiverId, Long senderId) {
        return chatMessageRepository.countByReceiverIdAndSenderIdAndIsReadFalseAndIsDeletedFalse(
                receiverId, senderId);
    }
    
    /**
     * Async method to get unread count from specific sender
     */
    @Transactional(readOnly = true)
    @Async("chatThreadPoolExecutor")
    public CompletableFuture<Long> getUnreadCountFromSenderAsync(Long receiverId, Long senderId) {
        try {
            Long count = chatMessageRepository.countByReceiverIdAndSenderIdAndIsReadFalseAndIsDeletedFalse(
                    receiverId, senderId);
            return CompletableFuture.completedFuture(count);
            
        } catch (Exception e) {
            log.error("❌ Error getting unread count from sender: {}", e.getMessage(), e);
            return CompletableFuture.failedFuture(e);
        }
    }
    
    /**
     * Async method to send typing notification
     */
    public void sendTypingNotification(Long senderId, Long receiverId, 
                                       String senderName, boolean isTyping) {
        ChatNotificationDto notification = ChatNotificationDto.createTypingNotification(
                senderId, receiverId, senderName, isTyping);
        
        sendTypingNotificationAsync(notification);
    }
    
    /**
     * Async execution of typing notification
     */
    @Async("notificationThreadPoolExecutor")
    private void sendTypingNotificationAsync(ChatNotificationDto notification) {
        try {
            messagingTemplate.convertAndSendToUser(
                    notification.getReceiverId().toString(),
                    "/queue/typing",
                    notification
            );
            log.debug("✅ Typing notification sent to user {}", notification.getReceiverId());
        } catch (Exception e) {
            log.error("❌ Error sending typing notification: {}", e.getMessage(), e);
        }
    }
    
    /**
     * Send notification with async execution
     */
    @SuppressWarnings("unused")
    private void sendNotification(ChatMessage message) {
        sendNotificationAsync(message);
    }
    
    /**
     * Async execution of message notification
     */
    @Async("notificationThreadPoolExecutor")
    private void sendNotificationAsync(ChatMessage message) {
        try {
            ChatNotificationDto notification = ChatNotificationDto.builder()
                    .messageId(message.getId())
                    .senderId(message.getSenderId())
                    .senderName(message.getSenderName())
                    .senderRole(message.getSenderRole())
                    .receiverId(message.getReceiverId())
                    .receiverName(message.getReceiverName())
                    .content(message.getContent())
                    .conversationId(message.getConversationId())
                    .timestamp(LocalDateTime.now())
                    .build();
            
            // Get unread count asynchronously
            getUnreadCountFromSenderAsync(message.getReceiverId(), message.getSenderId())
                    .thenAccept(count -> {
                        notification.setUnreadCount(count.intValue());
                        
                        // Send to specific user
                        messagingTemplate.convertAndSendToUser(
                                message.getReceiverId().toString(),
                                "/queue/messages",
                                notification
                        );
                        log.debug("✅ Notification sent to user {}", message.getReceiverId());
                    })
                    .exceptionally(e -> {
                        log.error("❌ Error getting unread count for notification: {}", e.getMessage());
                        return null;
                    });
            
            // Also broadcast to conversation topic
            messagingTemplate.convertAndSend(
                    "/topic/conversation/" + message.getConversationId(),
                    convertToDto(message)
            );
            
        } catch (Exception e) {
            log.error("❌ Error sending async notification: {}", e.getMessage(), e);
        }
    }
    
    /**
     * Send read receipt with async execution
     */
    @SuppressWarnings("unused")
    private void sendReadReceipt(ChatMessage message) {
        sendReadReceiptAsync(message);
    }
    
    /**
     * Async execution of read receipt notification
     */
    @Async("notificationThreadPoolExecutor")
    private void sendReadReceiptAsync(ChatMessage message) {
        try {
            ChatNotificationDto notification = ChatNotificationDto.builder()
                    .messageId(message.getId())
                    .senderId(message.getReceiverId()) // The one who read
                    .senderName(message.getReceiverName())
                    .receiverId(message.getSenderId()) // Original sender
                    .receiverName(message.getSenderName())
                    .content("")
                    .type(ChatNotificationDto.NotificationType.READ_RECEIPT)
                    .timestamp(LocalDateTime.now())
                    .build();
            
            messagingTemplate.convertAndSendToUser(
                    message.getSenderId().toString(),
                    "/queue/read-receipts",
                    notification
            );
            log.debug("✅ Read receipt sent to user {}", message.getSenderId());
            
        } catch (Exception e) {
            log.error("❌ Error sending read receipt: {}", e.getMessage(), e);
        }
    }
    
    /**
     * Send delete notification with async execution
     */
    @SuppressWarnings("unused")
    private void sendDeleteNotification(ChatMessage message) {
        sendDeleteNotificationAsync(message);
    }
    
    /**
     * Async execution of delete notification
     */
    @Async("notificationThreadPoolExecutor")
    private void sendDeleteNotificationAsync(ChatMessage message) {
        try {
            Long otherUserId = message.getSenderId().equals(message.getDeletedBy()) ? 
                              message.getReceiverId() : message.getSenderId();
            String otherUserName = message.getSenderId().equals(message.getDeletedBy()) ? 
                                  message.getReceiverName() : message.getSenderName();
            String deletedByName = message.getSenderId().equals(message.getDeletedBy()) ? 
                                  message.getSenderName() : message.getReceiverName();
            
            ChatNotificationDto notification = ChatNotificationDto.builder()
                    .messageId(message.getId())
                    .senderId(message.getDeletedBy())
                    .senderName(deletedByName)
                    .receiverId(otherUserId)
                    .receiverName(otherUserName)
                    .type(ChatNotificationDto.NotificationType.MESSAGE_DELETE)
                    .timestamp(LocalDateTime.now())
                    .build();
            
            messagingTemplate.convertAndSendToUser(
                    otherUserId.toString(),
                    "/queue/message-delete",
                    notification
            );
            log.debug("✅ Delete notification sent to user {}", otherUserId);
            
        } catch (Exception e) {
            log.error("❌ Error sending delete notification: {}", e.getMessage(), e);
        }
    }
    
    /**
     * Send online status with async execution
     */
    public void sendOnlineStatus(Long userId, boolean isOnline) {
        sendOnlineStatusAsync(userId, isOnline);
    }
    
    /**
     * Async execution of online status notification
     */
    @Async("notificationThreadPoolExecutor")
    private void sendOnlineStatusAsync(Long userId, boolean isOnline) {
        try {
            // Fetch user details
            User user = userRepository.findById(userId)
                    .orElse(null);
            
            if (user == null) {
                log.warn("⚠️ User {} not found for online status", userId);
                return;
            }
            
            ChatNotificationDto notification = ChatNotificationDto.builder()
                    .senderId(userId)
                    .senderName(user.getFullName())  // FIXED: Use getFullName() instead of getName()
                    .senderRole(user.getRole().name())   // FIXED: Convert enum to String
                    .receiverId(0L)  // Set 0 for broadcast messages (no specific receiver)
                    .type(isOnline ? 
                          ChatNotificationDto.NotificationType.USER_ONLINE : 
                          ChatNotificationDto.NotificationType.USER_OFFLINE)
                    .timestamp(LocalDateTime.now())
                    .build();
            
            // Broadcast to all users (in production, send to friends/contacts only)
            messagingTemplate.convertAndSend(
                    "/topic/online-status",
                    notification
            );
            log.debug("✅ Online status ({}) broadcast for user {} ({})", 
                     isOnline ? "ONLINE" : "OFFLINE", userId, user.getFullName());
            
        } catch (Exception e) {
            log.error("❌ Error sending online status: {}", e.getMessage(), e);
        }
    }
    
    private ChatMessageDto convertToDto(ChatMessage message) {
        return ChatMessageDto.builder()
                .id(message.getId())
                .senderId(message.getSenderId())
                .senderName(message.getSenderName())
                .senderRole(message.getSenderRole())
                .receiverId(message.getReceiverId())
                .receiverName(message.getReceiverName())
                .receiverRole(message.getReceiverRole())
                .content(message.getContent())
                .messageType(message.getMessageType())
                .fileUrl(message.getFileUrl())
                .fileName(message.getFileName())
                .fileSize(message.getFileSize())
                .status(message.getStatus())
                .isRead(message.getIsRead())
                .readAt(message.getReadAt())
                .deliveredAt(message.getDeliveredAt())
                .reaction(message.getReaction())
                .replyTo(message.getReplyTo())
                .conversationId(message.getConversationId())
                .metadata(message.getMetadata())
                .createdAt(message.getCreatedAt())
                .updatedAt(message.getUpdatedAt())
                .build();
    }
}