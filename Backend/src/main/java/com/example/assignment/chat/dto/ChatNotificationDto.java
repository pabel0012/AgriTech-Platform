package com.example.assignment.chat.dto;

import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.*;

import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ChatNotificationDto {
    
    private UUID messageId;
    
    @NonNull
    private Long senderId;
    
    @NonNull
    private String senderName;
    
    private String senderRole;
    
    @NonNull
    private Long receiverId;
    
    private String receiverName;
    
    private String content;
    
    private String conversationId;
    
    @Builder.Default
    private NotificationType type = NotificationType.MESSAGE;
    
    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime timestamp;
    
    private Integer unreadCount;
    
    private Boolean isGroup;
    
    private String groupName;
    
    private String groupAvatar;
    
    // Online status field
    private Long userId;
    
    private Boolean isOnline;
    
    // Enum for notification types
    public enum NotificationType {
        MESSAGE,
        TYPING,
        READ_RECEIPT,
        DELIVERY_RECEIPT,
        USER_ONLINE,
        USER_OFFLINE,
        MESSAGE_REACTION,
        MESSAGE_DELETE,
        CALL_REQUEST,
        CALL_END,
        GROUP_UPDATE,
        SYSTEM
    }
    
    // Helper method for typing notification
    public static ChatNotificationDto createTypingNotification(Long senderId, Long receiverId, 
                                                               String senderName, boolean isTyping) {
        return ChatNotificationDto.builder()
                .senderId(senderId)
                .senderName(senderName)
                .receiverId(receiverId)
                .content(isTyping ? "typing..." : "")
                .type(isTyping ? NotificationType.TYPING : null)
                .timestamp(LocalDateTime.now())
                .build();
    }
}