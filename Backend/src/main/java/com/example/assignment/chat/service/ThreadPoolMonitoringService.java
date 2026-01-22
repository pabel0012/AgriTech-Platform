package com.example.assignment.chat.service;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.scheduling.concurrent.ThreadPoolTaskExecutor;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

/**
 * Thread Pool Monitoring Service
 * Monitors performance and health of chat thread pools
 */
@Service
@Slf4j
public class ThreadPoolMonitoringService {
    
    private final ThreadPoolTaskExecutor chatThreadPoolExecutor;
    private final ThreadPoolTaskExecutor websocketThreadPoolExecutor;
    private final ThreadPoolTaskExecutor notificationThreadPoolExecutor;
    
    public ThreadPoolMonitoringService(
            @Qualifier("chatThreadPoolExecutor") ThreadPoolTaskExecutor chatThreadPoolExecutor,
            @Qualifier("websocketThreadPoolExecutor") ThreadPoolTaskExecutor websocketThreadPoolExecutor,
            @Qualifier("notificationThreadPoolExecutor") ThreadPoolTaskExecutor notificationThreadPoolExecutor) {
        this.chatThreadPoolExecutor = chatThreadPoolExecutor;
        this.websocketThreadPoolExecutor = websocketThreadPoolExecutor;
        this.notificationThreadPoolExecutor = notificationThreadPoolExecutor;
    }
    
    /**
     * Get chat thread pool statistics
     */
    public Map<String, Object> getChatThreadPoolStats() {
        return getThreadPoolStats(chatThreadPoolExecutor, "Chat Thread Pool");
    }
    
    /**
     * Get WebSocket thread pool statistics
     */
    public Map<String, Object> getWebSocketThreadPoolStats() {
        return getThreadPoolStats(websocketThreadPoolExecutor, "WebSocket Thread Pool");
    }
    
    /**
     * Get notification thread pool statistics
     */
    public Map<String, Object> getNotificationThreadPoolStats() {
        return getThreadPoolStats(notificationThreadPoolExecutor, "Notification Thread Pool");
    }
    
    /**
     * Get all thread pool statistics
     */
    public Map<String, Map<String, Object>> getAllThreadPoolStats() {
        Map<String, Map<String, Object>> allStats = new HashMap<>();
        allStats.put("chat", getChatThreadPoolStats());
        allStats.put("websocket", getWebSocketThreadPoolStats());
        allStats.put("notification", getNotificationThreadPoolStats());
        return allStats;
    }
    
    /**
     * Get thread pool statistics
     */
    private Map<String, Object> getThreadPoolStats(ThreadPoolTaskExecutor executor, String poolName) {
        Map<String, Object> stats = new HashMap<>();
        
        try {
            stats.put("poolName", poolName);
            stats.put("corePoolSize", executor.getCorePoolSize());
            stats.put("maxPoolSize", executor.getMaxPoolSize());
            stats.put("queueCapacity", executor.getQueueCapacity());
            stats.put("activeCount", executor.getActiveCount());
            stats.put("poolSize", executor.getPoolSize());
            
            if (executor.getThreadPoolExecutor() != null) {
                stats.put("completedTaskCount", 
                        executor.getThreadPoolExecutor().getCompletedTaskCount());
                stats.put("taskCount", 
                        executor.getThreadPoolExecutor().getTaskCount());
                stats.put("largestPoolSize", 
                        executor.getThreadPoolExecutor().getLargestPoolSize());
                stats.put("queueSize", 
                        executor.getThreadPoolExecutor().getQueue().size());
            }
            
            stats.put("utilizationPercentage", 
                    String.format("%.2f%%", 
                            (executor.getActiveCount() * 100.0) / executor.getMaxPoolSize()));
            
            log.debug("📊 {} Statistics: {}", poolName, stats);
            
        } catch (Exception e) {
            log.error("❌ Error getting thread pool stats for {}: {}", poolName, e.getMessage());
        }
        
        return stats;
    }
    
    /**
     * Log all thread pool statistics
     */
    public void logAllStats() {
        try {
            Map<String, Map<String, Object>> allStats = getAllThreadPoolStats();
            
            log.info("╔══════════════════════════════════════════════════════════╗");
            log.info("║         THREAD POOL MONITORING STATISTICS                ║");
            log.info("╚══════════════════════════════════════════════════════════╝");
            
            allStats.forEach((poolType, stats) -> {
                log.info("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
                log.info("📌 {} ({})", stats.get("poolName"), poolType.toUpperCase());
                log.info("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
                log.info("   🔸 Core Pool Size: {}", stats.get("corePoolSize"));
                log.info("   🔹 Max Pool Size: {}", stats.get("maxPoolSize"));
                log.info("   🔶 Queue Capacity: {}", stats.get("queueCapacity"));
                log.info("   🔴 Active Count: {}", stats.get("activeCount"));
                log.info("   🟡 Pool Size: {}", stats.get("poolSize"));
                log.info("   🟢 Queue Size: {}", stats.get("queueSize"));
                log.info("   🔵 Completed Tasks: {}", stats.get("completedTaskCount"));
                log.info("   🟣 Total Tasks: {}", stats.get("taskCount"));
                log.info("   ⚪ Largest Pool Size: {}", stats.get("largestPoolSize"));
                log.info("   ⭐ Utilization: {}", stats.get("utilizationPercentage"));
            });
            
            log.info("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
            
        } catch (Exception e) {
            log.error("❌ Error logging thread pool stats: {}", e.getMessage(), e);
        }
    }
    
    /**
     * Check if any thread pool is overloaded (>80% utilization)
     */
    public boolean isAnyPoolOverloaded() {
        return isPoolOverloaded(chatThreadPoolExecutor, "Chat") ||
               isPoolOverloaded(websocketThreadPoolExecutor, "WebSocket") ||
               isPoolOverloaded(notificationThreadPoolExecutor, "Notification");
    }
    
    /**
     * Check if specific thread pool is overloaded
     */
    private boolean isPoolOverloaded(ThreadPoolTaskExecutor executor, String poolName) {
        double utilization = (executor.getActiveCount() * 100.0) / executor.getMaxPoolSize();
        if (utilization > 80) {
            log.warn("⚠️  {} Thread Pool is OVERLOADED: {:.2f}%", poolName, utilization);
            return true;
        }
        return false;
    }
}
