package com.example.assignment.config;

import org.springframework.boot.test.context.TestConfiguration;
import org.springframework.context.annotation.Bean;
import org.springframework.scheduling.concurrent.ThreadPoolTaskExecutor;

/**
 * Test configuration for Async components
 * Provides simplified thread pools for testing
 */
@TestConfiguration
public class TestAsyncConfig {
    
    @Bean(name = "chatThreadPoolExecutor")
    public ThreadPoolTaskExecutor chatThreadPoolExecutor() {
        ThreadPoolTaskExecutor executor = new ThreadPoolTaskExecutor();
        executor.setCorePoolSize(2);
        executor.setMaxPoolSize(4);
        executor.setQueueCapacity(100);
        executor.setThreadNamePrefix("test-chat-");
        executor.initialize();
        return executor;
    }
    
    @Bean(name = "websocketThreadPoolExecutor")
    public ThreadPoolTaskExecutor websocketThreadPoolExecutor() {
        ThreadPoolTaskExecutor executor = new ThreadPoolTaskExecutor();
        executor.setCorePoolSize(2);
        executor.setMaxPoolSize(4);
        executor.setQueueCapacity(100);
        executor.setThreadNamePrefix("test-websocket-");
        executor.initialize();
        return executor;
    }
    
    @Bean(name = "notificationThreadPoolExecutor")
    public ThreadPoolTaskExecutor notificationThreadPoolExecutor() {
        ThreadPoolTaskExecutor executor = new ThreadPoolTaskExecutor();
        executor.setCorePoolSize(2);
        executor.setMaxPoolSize(4);
        executor.setQueueCapacity(100);
        executor.setThreadNamePrefix("test-notification-");
        executor.initialize();
        return executor;
    }
}
