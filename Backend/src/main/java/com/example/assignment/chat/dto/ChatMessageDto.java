package com.example.assignment.chat.dto;

import com.example.assignment.chat.entity.ChatMessage.MessageType;
import com.example.assignment.chat.entity.ChatMessage.MessageStatus;
import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.*;

import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ChatMessageDto {
    
    private UUID id;
    
    @NonNull
    private Long senderId;
    
    @NonNull
    private String senderName;
    
    private String senderRole;
    
    @NonNull
    private Long receiverId;
    
    @NonNull
    private String receiverName;
    
    private String receiverRole;
    
    @NonNull
    private String content;
    
    @Builder.Default
    private MessageType messageType = MessageType.TEXT;
    
    private String fileUrl;
    
    private String fileName;
    
    private Long fileSize;
    
    @Builder.Default
    private MessageStatus status = MessageStatus.SENT;
    
    private Boolean isRead;
    
    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime readAt;
    
    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime deliveredAt;
    
    private String reaction;
    
    private UUID replyTo;
    
    private String conversationId;
    
    private String metadata;
    
    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime createdAt;
    
    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime updatedAt;
    
    // Helper method to check if message belongs to a user
    public boolean belongsToUser(Long userId) {
        return senderId.equals(userId) || receiverId.equals(userId);
    }
    
    // Helper method to get other user ID in conversation
    public Long getOtherUserId(Long currentUserId) {
        if (senderId.equals(currentUserId)) {
            return receiverId;
        } else if (receiverId.equals(currentUserId)) {
            return senderId;
        }
        return null;
    }
    
    // Helper method to check if message is from current user
    public boolean isFromCurrentUser(Long currentUserId) {
        return senderId.equals(currentUserId);
    }
}