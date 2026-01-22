package com.example.assignment.chat.service;

import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.stream.Collectors;

/**
 * Chat Session Manager for handling concurrent user sessions
 * Thread-safe management of active chat sessions
 */
@Service
@Slf4j
public class ChatSessionManager {
    
    /**
     * Thread-safe map to store active user sessions
     * Key: User ID, Value: Session information
     */
    private final Map<Long, UserSession> activeSessions = new ConcurrentHashMap<>();
    
    /**
     * Thread-safe map to store unread message counts
     * Key: User ID, Value: Unread count
     */
    private final Map<Long, Integer> unreadCounts = new ConcurrentHashMap<>();
    
    /**
     * Register a user session
     */
    public void registerSession(Long userId, String sessionId) {
        try {
            UserSession session = UserSession.builder()
                    .userId(userId)
                    .sessionId(sessionId)
                    .loginTime(LocalDateTime.now())
                    .lastActivityTime(LocalDateTime.now())
                    .isOnline(true)
                    .build();
            
            activeSessions.put(userId, session);
            unreadCounts.putIfAbsent(userId, 0);
            
            log.info("✅ Session registered for user {} (Session: {})", userId, sessionId);
            log.debug("📊 Total active sessions: {}", activeSessions.size());
            
        } catch (Exception e) {
            log.error("❌ Error registering session for user {}: {}", userId, e.getMessage(), e);
        }
    }
    
    /**
     * Unregister a user session
     */
    public void unregisterSession(Long userId) {
        try {
            UserSession removed = activeSessions.remove(userId);
            if (removed != null) {
                log.info("✅ Session unregistered for user {} (Duration: {} seconds)", 
                        userId, 
                        java.time.temporal.ChronoUnit.SECONDS.between(
                                removed.getLoginTime(), LocalDateTime.now()));
                log.debug("📊 Total active sessions: {}", activeSessions.size());
            }
        } catch (Exception e) {
            log.error("❌ Error unregistering session for user {}: {}", userId, e.getMessage(), e);
        }
    }
    
    /**
     * Update user activity timestamp
     */
    public void updateActivity(Long userId) {
        try {
            activeSessions.computeIfPresent(userId, (uid, session) -> {
                session.setLastActivityTime(LocalDateTime.now());
                return session;
            });
        } catch (Exception e) {
            log.error("❌ Error updating activity for user {}: {}", userId, e.getMessage());
        }
    }
    
    /**
     * Check if user is online
     */
    public boolean isUserOnline(Long userId) {
        UserSession session = activeSessions.get(userId);
        return session != null && session.isOnline();
    }
    
    /**
     * Get total active sessions count
     */
    public int getActiveSessionsCount() {
        return activeSessions.size();
    }
    
    /**
     * Get all online users
     */
    public java.util.List<Long> getAllOnlineUsers() {
        return activeSessions.entrySet().stream()
                .filter(e -> e.getValue().isOnline())
                .map(Map.Entry::getKey)
                .collect(Collectors.toList());
    }
    
    /**
     * Update unread message count for user
     */
    public void updateUnreadCount(Long userId, int count) {
        try {
            unreadCounts.put(userId, count);
            log.debug("📬 Unread count updated for user {}: {}", userId, count);
        } catch (Exception e) {
            log.error("❌ Error updating unread count: {}", e.getMessage());
        }
    }
    
    /**
     * Get unread count for user
     */
    public int getUnreadCount(Long userId) {
        return unreadCounts.getOrDefault(userId, 0);
    }
    
    /**
     * Increment unread count for user
     */
    public void incrementUnreadCount(Long userId) {
        Integer currentCount = unreadCounts.get(userId);
        unreadCounts.put(userId, (currentCount != null ? currentCount : 0) + 1);
    }
    
    /**
     * Clear unread count for user
     */
    public void clearUnreadCount(Long userId) {
        unreadCounts.put(userId, 0);
    }
    
    /**
     * Inner class to represent a user session
     */
    @lombok.Data
    @lombok.Builder
    @lombok.AllArgsConstructor
    @lombok.NoArgsConstructor
    public static class UserSession {
        private Long userId;
        private String sessionId;
        private LocalDateTime loginTime;
        private LocalDateTime lastActivityTime;
        private boolean isOnline;
    }
    
    /**
     * Get session statistics
     */
    public SessionStatistics getSessionStatistics() {
        int totalSessions = activeSessions.size();
        int totalUnreadMessages = unreadCounts.values().stream()
                .mapToInt(Integer::intValue)
                .sum();
        
        return SessionStatistics.builder()
                .totalActiveSessions(totalSessions)
                .totalOnlineUsers(getAllOnlineUsers().size())
                .totalUnreadMessages(totalUnreadMessages)
                .timestamp(LocalDateTime.now())
                .build();
    }
    
    /**
     * Session statistics DTO
     */
    @lombok.Data
    @lombok.Builder
    public static class SessionStatistics {
        private int totalActiveSessions;
        private int totalOnlineUsers;
        private int totalUnreadMessages;
        private LocalDateTime timestamp;
    }
}
