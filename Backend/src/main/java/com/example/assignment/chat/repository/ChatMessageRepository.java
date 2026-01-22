package com.example.assignment.chat.repository;

import com.example.assignment.chat.entity.ChatMessage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Repository
public interface ChatMessageRepository extends JpaRepository<ChatMessage, UUID> {
    
    // Find messages between two users
    @Query("SELECT m FROM ChatMessage m WHERE " +
           "((m.senderId = :user1 AND m.receiverId = :user2) OR " +
           "(m.senderId = :user2 AND m.receiverId = :user1)) " +
           "AND m.isDeleted = false ORDER BY m.createdAt ASC")
    List<ChatMessage> findConversation(@Param("user1") Long user1, @Param("user2") Long user2);
    
    // Find unread messages for a user
    List<ChatMessage> findByReceiverIdAndIsReadFalseAndIsDeletedFalse(Long receiverId);
    
    // Count unread messages from specific sender
    Long countByReceiverIdAndSenderIdAndIsReadFalseAndIsDeletedFalse(Long receiverId, Long senderId);
    
    // Find messages by conversation ID
    List<ChatMessage> findByConversationIdAndIsDeletedFalseOrderByCreatedAtAsc(String conversationId);
    
    // Find recent conversations for a user
    @Query("SELECT m FROM ChatMessage m WHERE " +
           "(m.senderId = :userId OR m.receiverId = :userId) " +
           "AND m.isDeleted = false " +
           "ORDER BY m.createdAt DESC")
    List<ChatMessage> findRecentConversations(@Param("userId") Long userId);
    
    // Find last message in a conversation
    @Query("SELECT m FROM ChatMessage m WHERE " +
           "((m.senderId = :user1 AND m.receiverId = :user2) OR " +
           "(m.senderId = :user2 AND m.receiverId = :user1)) " +
           "AND m.isDeleted = false ORDER BY m.createdAt DESC LIMIT 1")
    ChatMessage findLastMessage(@Param("user1") Long user1, @Param("user2") Long user2);
    
    // Find messages after a certain timestamp
    List<ChatMessage> findByCreatedAtAfterAndConversationIdAndIsDeletedFalse(
        LocalDateTime after, String conversationId);
    
    // Soft delete messages in a conversation
    @Modifying
    @Transactional
    @Query("UPDATE ChatMessage m SET m.isDeleted = true, m.deletedAt = :now, " +
           "m.deletedBy = :userId WHERE m.conversationId = :conversationId")
    void softDeleteConversation(@Param("conversationId") String conversationId, 
                               @Param("userId") Long userId, 
                               @Param("now") LocalDateTime now);
    
    // Mark messages as read
    @Modifying
    @Transactional
    @Query("UPDATE ChatMessage m SET m.isRead = true, m.readAt = :now, m.status = 'READ' " +
           "WHERE m.id IN :messageIds AND m.receiverId = :userId")
    void markMessagesAsRead(@Param("messageIds") List<UUID> messageIds, 
                           @Param("userId") Long userId, 
                           @Param("now") LocalDateTime now);
    
    // Find all messages between two users (including deleted for admin)
    @Query("SELECT m FROM ChatMessage m WHERE " +
           "((m.senderId = :user1 AND m.receiverId = :user2) OR " +
           "(m.senderId = :user2 AND m.receiverId = :user1)) " +
           "ORDER BY m.createdAt ASC")
    List<ChatMessage> findAllConversation(@Param("user1") Long user1, @Param("user2") Long user2);
    
    // Get conversation participants for a user
    @Query("SELECT DISTINCT CASE " +
           "WHEN m.senderId = :userId THEN m.receiverId " +
           "WHEN m.receiverId = :userId THEN m.senderId " +
           "END " +
           "FROM ChatMessage m " +
           "WHERE (m.senderId = :userId OR m.receiverId = :userId) " +
           "AND m.isDeleted = false")
    List<Long> findConversationParticipants(@Param("userId") Long userId);
    
    // Get unread count per conversation
    @Query("SELECT m.senderId, COUNT(m) FROM ChatMessage m " +
           "WHERE m.receiverId = :userId AND m.isRead = false AND m.isDeleted = false " +
           "GROUP BY m.senderId")
    List<Object[]> getUnreadCountsBySender(@Param("userId") Long userId);
}