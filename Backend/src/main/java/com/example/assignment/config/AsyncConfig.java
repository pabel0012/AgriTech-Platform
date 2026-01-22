package com.example.assignment.config;

import lombok.extern.slf4j.Slf4j;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.scheduling.annotation.EnableAsync;
import org.springframework.scheduling.concurrent.ThreadPoolTaskExecutor;

/**
 * Async Configuration for Multi-User Chat Threading
 * Enables non-blocking operations for concurrent chat handling
 */
@Configuration
@EnableAsync
@Slf4j
public class AsyncConfig {
    
    /**
     * Configure thread pool for chat operations
     * Core size: Number of processor cores
     * Max size: 2x processor cores
     * Queue: 500 tasks
     * Keep alive time: 60 seconds
     */
    @Bean(name = "chatThreadPoolExecutor")
    public ThreadPoolTaskExecutor chatThreadPoolExecutor() {
        ThreadPoolTaskExecutor executor = new ThreadPoolTaskExecutor();
        
        int corePoolSize = Runtime.getRuntime().availableProcessors();
        int maxPoolSize = corePoolSize * 2;
        
        executor.setCorePoolSize(corePoolSize);
        executor.setMaxPoolSize(maxPoolSize);
        executor.setQueueCapacity(500);
        executor.setThreadNamePrefix("chat-async-");
        executor.setWaitForTasksToCompleteOnShutdown(true);
        executor.setAwaitTerminationSeconds(60);
        
        executor.initialize();
        
        log.info("✅ Chat Thread Pool Initialized:");
        log.info("   📊 Core Pool Size: {}", corePoolSize);
        log.info("   📈 Max Pool Size: {}", maxPoolSize);
        log.info("   🎯 Queue Capacity: 500");
        log.info("   ⏱️  Keep Alive Time: 60 seconds");
        
        return executor;
    }
    
    /**
     * Dedicated executor for WebSocket message handling
     * Handles concurrent STOMP connections
     */
    @Bean(name = "websocketThreadPoolExecutor")
    public ThreadPoolTaskExecutor websocketThreadPoolExecutor() {
        ThreadPoolTaskExecutor executor = new ThreadPoolTaskExecutor();
        
        int corePoolSize = Runtime.getRuntime().availableProcessors() * 2;
        int maxPoolSize = corePoolSize * 2;
        
        executor.setCorePoolSize(corePoolSize);
        executor.setMaxPoolSize(maxPoolSize);
        executor.setQueueCapacity(1000);
        executor.setThreadNamePrefix("websocket-async-");
        executor.setWaitForTasksToCompleteOnShutdown(true);
        executor.setAwaitTerminationSeconds(60);
        
        executor.initialize();
        
        log.info("✅ WebSocket Thread Pool Initialized:");
        log.info("   📊 Core Pool Size: {}", corePoolSize);
        log.info("   📈 Max Pool Size: {}", maxPoolSize);
        log.info("   🎯 Queue Capacity: 1000");
        
        return executor;
    }
    
    /**
     * Dedicated executor for notification delivery
     * Handles sending messages to users
     */
    @Bean(name = "notificationThreadPoolExecutor")
    public ThreadPoolTaskExecutor notificationThreadPoolExecutor() {
        ThreadPoolTaskExecutor executor = new ThreadPoolTaskExecutor();
        
        int corePoolSize = Math.max(4, Runtime.getRuntime().availableProcessors());
        int maxPoolSize = corePoolSize * 2;
        
        executor.setCorePoolSize(corePoolSize);
        executor.setMaxPoolSize(maxPoolSize);
        executor.setQueueCapacity(2000);
        executor.setThreadNamePrefix("notification-async-");
        executor.setWaitForTasksToCompleteOnShutdown(true);
        executor.setAwaitTerminationSeconds(30);
        
        executor.initialize();
        
        log.info("✅ Notification Thread Pool Initialized:");
        log.info("   📊 Core Pool Size: {}", corePoolSize);
        log.info("   📈 Max Pool Size: {}", maxPoolSize);
        log.info("   🎯 Queue Capacity: 2000");
        
        return executor;
    }
}
