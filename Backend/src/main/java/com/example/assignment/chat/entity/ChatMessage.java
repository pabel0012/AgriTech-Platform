package com.example.assignment.chat.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;
import org.hibernate.annotations.UuidGenerator;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "chat_messages", 
       indexes = {
           @Index(name = "idx_sender_receiver", columnList = "sender_id, receiver_id"),
           @Index(name = "idx_timestamp", columnList = "created_at"),
           @Index(name = "idx_conversation", columnList = "sender_id, receiver_id, created_at"),
           @Index(name = "idx_status", columnList = "status")
       })
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@ToString
public class ChatMessage {
    
    @Id
    @UuidGenerator
    @Column(name = "id", updatable = false, nullable = false)
    private UUID id;
    
    @Column(name = "sender_id", nullable = false)
    private Long senderId;
    
    @Column(name = "sender_name", nullable = false)
    private String senderName;
    
    @Column(name = "sender_role")
    private String senderRole;
    
    @Column(name = "receiver_id", nullable = false)
    private Long receiverId;
    
    @Column(name = "receiver_name", nullable = false)
    private String receiverName;
    
    @Column(name = "receiver_role")
    private String receiverRole;
    
    @Column(name = "content", nullable = false, length = 2000)
    private String content;
    
    @Enumerated(EnumType.STRING)
    @Column(name = "message_type", nullable = false)
    @Builder.Default
    private MessageType messageType = MessageType.TEXT;
    
    @Column(name = "file_url")
    private String fileUrl;
    
    @Column(name = "file_name")
    private String fileName;
    
    @Column(name = "file_size")
    private Long fileSize;
    
    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false)
    @Builder.Default
    private MessageStatus status = MessageStatus.SENT;
    
    @Column(name = "is_read", nullable = false)
    @Builder.Default
    private Boolean isRead = false;
    
    @Column(name = "read_at")
    private LocalDateTime readAt;
    
    @Column(name = "delivered_at")
    private LocalDateTime deliveredAt;
    
    @Column(name = "reaction")
    private String reaction; // Emoji reaction
    
    @Column(name = "reply_to")
    private UUID replyTo; // For threaded messages
    
    @Column(name = "conversation_id")
    private String conversationId; // Generated from sorted user IDs
    
    @Column(name = "metadata", columnDefinition = "TEXT")
    private String metadata; // Additional metadata as JSON
    
    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;
    
    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
    
    @Column(name = "deleted_at")
    private LocalDateTime deletedAt;
    
    @Column(name = "is_deleted", nullable = false)
    @Builder.Default
    private Boolean isDeleted = false;
    
    @Column(name = "deleted_by")
    private Long deletedBy;
    
    // Pre-persist callback to generate conversation ID
    @PrePersist
    public void generateConversationId() {
        if (this.conversationId == null) {
            long minId = Math.min(this.senderId, this.receiverId);
            long maxId = Math.max(this.senderId, this.receiverId);
            this.conversationId = minId + "_" + maxId;
        }
    }
    
    // Helper method to mark message as read
    public void markAsRead() {
        this.isRead = true;
        this.readAt = LocalDateTime.now();
        this.status = MessageStatus.READ;
    }
    
    // Helper method to mark message as delivered
    public void markAsDelivered() {
        this.deliveredAt = LocalDateTime.now();
        this.status = MessageStatus.DELIVERED;
    }
    
    // Helper method to soft delete
    public void softDelete(Long userId) {
        this.isDeleted = true;
        this.deletedAt = LocalDateTime.now();
        this.deletedBy = userId;
    }
    
    // Enum for message types
    public enum MessageType {
        TEXT,
        IMAGE,
        FILE,
        AUDIO,
        VIDEO,
        LOCATION,
        CONTACT,
        SYSTEM
    }
    
    // Enum for message status
    public enum MessageStatus {
        SENDING,
        SENT,
        DELIVERED,
        READ,
        FAILED,
        PENDING
    }
}