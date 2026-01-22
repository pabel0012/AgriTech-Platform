package com.example.assignment.notification.service;

import com.example.assignment.notification.dto.NotificationDto;
import com.example.assignment.notification.entity.Notification;
import com.example.assignment.notification.entity.NotificationType;
import com.example.assignment.notification.repository.NotificationRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.scheduling.annotation.Async;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.concurrent.CompletableFuture;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class NotificationService {

    private final NotificationRepository notificationRepository;
    private final SimpMessagingTemplate messagingTemplate;
    private final WeatherNotificationService weatherService;
    private final PriceNotificationService priceService;

    /**
     * Send notification asynchronously using multithreading
     */
    @Async("notificationTaskExecutor")
    public CompletableFuture<Notification> sendNotificationAsync(
            Long farmerId,
            String title,
            String message,
            NotificationType type,
            String metadata
    ) {
        return CompletableFuture.supplyAsync(() -> {
            try {
                log.info("Sending notification to farmer {} in thread: {}", 
                        farmerId, Thread.currentThread().getName());

                // Save to database
                Notification notification = Notification.builder()
                        .farmerId(farmerId)
                        .title(title)
                        .message(message)
                        .type(type)
                        .read(false)
                        .timestamp(LocalDateTime.now())
                        .metadata(metadata)
                        .build();

                notification = notificationRepository.save(notification);

                // Send via WebSocket
                NotificationDto dto = convertToDto(notification);
                messagingTemplate.convertAndSend(
                        "/topic/notifications/farmer/" + farmerId,
                        dto
                );

                log.info("Notification sent successfully to farmer {}", farmerId);
                return notification;
            } catch (Exception e) {
                log.error("Error sending notification to farmer {}: {}", farmerId, e.getMessage());
                throw new RuntimeException("Failed to send notification", e);
            }
        });
    }

    /**
     * Broadcast notification to all farmers asynchronously
     */
    @Async("notificationTaskExecutor")
    public CompletableFuture<Void> broadcastToAllFarmersAsync(
            String title,
            String message,
            NotificationType type
    ) {
        return CompletableFuture.runAsync(() -> {
            log.info("Broadcasting notification to all farmers in thread: {}", 
                    Thread.currentThread().getName());

            NotificationDto dto = NotificationDto.builder()
                    .title(title)
                    .message(message)
                    .type(type)
                    .read(false)
                    .timestamp(LocalDateTime.now())
                    .build();

            messagingTemplate.convertAndSend("/topic/notifications/farmers/all", dto);
            log.info("Broadcast notification sent to all farmers");
        });
    }

    /**
     * Get all notifications for a farmer
     */
    public List<NotificationDto> getNotificationsForFarmer(Long farmerId) {
        return notificationRepository.findByFarmerIdOrderByTimestampDesc(farmerId)
                .stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    /**
     * Get unread notifications count
     */
    public Long getUnreadCount(Long farmerId) {
        return notificationRepository.countByFarmerIdAndReadFalse(farmerId);
    }

    /**
     * Mark notification as read
     */
    @Transactional
    public void markAsRead(Long notificationId) {
        notificationRepository.findById(notificationId).ifPresent(notification -> {
            notification.setRead(true);
            notificationRepository.save(notification);
        });
    }

    /**
     * Mark all notifications as read for a farmer
     */
    @Transactional
    public void markAllAsRead(Long farmerId) {
        notificationRepository.markAllAsReadForFarmer(farmerId);
    }

    /**
     * Delete notification
     */
    @Transactional
    public void deleteNotification(Long notificationId) {
        notificationRepository.deleteById(notificationId);
    }

    /**
     * Scheduled task: Send weather updates (runs every 6 hours)
     */
    @Scheduled(cron = "0 0 */6 * * *") // Every 6 hours
    @Async("notificationTaskExecutor")
    public void sendScheduledWeatherUpdates() {
        log.info("Starting scheduled weather updates in thread: {}", 
                Thread.currentThread().getName());
        weatherService.sendWeatherUpdatesToAllFarmers();
    }

    /**
     * Scheduled task: Send price updates (runs every day at 9 AM)
     */
    @Scheduled(cron = "0 0 9 * * *") // Every day at 9 AM
    @Async("notificationTaskExecutor")
    public void sendScheduledPriceUpdates() {
        log.info("Starting scheduled price updates in thread: {}", 
                Thread.currentThread().getName());
        priceService.sendPriceUpdatesToAllFarmers();
    }

    /**
     * Scheduled task: Check for hazards (runs every hour)
     */
    @Scheduled(cron = "0 0 * * * *") // Every hour
    @Async("notificationTaskExecutor")
    public void checkForHazards() {
        log.info("Checking for weather hazards in thread: {}", 
                Thread.currentThread().getName());
        weatherService.checkAndSendHazardAlerts();
    }

    /**
     * Scheduled task: Clean old notifications (runs daily at midnight)
     */
    @Scheduled(cron = "0 0 0 * * *") // Daily at midnight
    @Transactional
    public void cleanOldNotifications() {
        log.info("Cleaning old notifications");
        LocalDateTime cutoffDate = LocalDateTime.now().minusDays(30);
        notificationRepository.deleteOldNotifications(cutoffDate);
    }

    /**
     * Convert entity to DTO
     */
    private NotificationDto convertToDto(Notification notification) {
        return NotificationDto.builder()
                .id(notification.getId())
                .farmerId(notification.getFarmerId())
                .title(notification.getTitle())
                .message(notification.getMessage())
                .type(notification.getType())
                .read(notification.getRead())
                .timestamp(notification.getTimestamp())
                .metadata(notification.getMetadata())
                .build();
    }
}
