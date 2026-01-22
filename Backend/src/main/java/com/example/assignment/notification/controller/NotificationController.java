package com.example.assignment.notification.controller;

import com.example.assignment.notification.dto.NotificationDto;
import com.example.assignment.notification.entity.Notification;
import com.example.assignment.notification.entity.NotificationType;
import com.example.assignment.notification.repository.NotificationRepository;
import com.example.assignment.notification.service.NotificationService;
import com.example.assignment.notification.service.WeatherNotificationService;
import com.example.assignment.notification.service.PriceNotificationService;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/notifications")
@RequiredArgsConstructor
@Slf4j
@CrossOrigin(origins = "http://localhost:5173")
public class NotificationController {

    private final NotificationService notificationService;
    private final WeatherNotificationService weatherService;
    private final PriceNotificationService priceService;
    private final NotificationRepository notificationRepository;
    private final SimpMessagingTemplate messagingTemplate;
    private final RestTemplate restTemplate;
    private final ObjectMapper objectMapper;
    
    private static final String WEATHER_API_URL = "https://api.open-meteo.com/v1/forecast";

    /**
     * Get all notifications for a farmer
     */
    @GetMapping("/farmer/{farmerId}")
    public ResponseEntity<List<NotificationDto>> getNotifications(
            @PathVariable Long farmerId,
            @AuthenticationPrincipal Object principal) {
        
        log.info("Fetching notifications for farmer {}", farmerId);
        List<NotificationDto> notifications = notificationService.getNotificationsForFarmer(farmerId);
        return ResponseEntity.ok(notifications);
    }

    /**
     * Get unread notifications count
     */
    @GetMapping("/farmer/{farmerId}/unread-count")
    public ResponseEntity<Map<String, Long>> getUnreadCount(@PathVariable Long farmerId) {
        Long count = notificationService.getUnreadCount(farmerId);
        return ResponseEntity.ok(Map.of("count", count));
    }

    /**
     * Mark notification as read
     */
    @PutMapping("/{notificationId}/read")
    public ResponseEntity<Map<String, String>> markAsRead(@PathVariable Long notificationId) {
        log.info("Marking notification {} as read", notificationId);
        notificationService.markAsRead(notificationId);
        return ResponseEntity.ok(Map.of("message", "Notification marked as read"));
    }

    /**
     * Mark all notifications as read for a farmer
     */
    @PutMapping("/farmer/{farmerId}/read-all")
    public ResponseEntity<Map<String, String>> markAllAsRead(@PathVariable Long farmerId) {
        log.info("Marking all notifications as read for farmer {}", farmerId);
        notificationService.markAllAsRead(farmerId);
        return ResponseEntity.ok(Map.of("message", "All notifications marked as read"));
    }

    /**
     * Delete notification
     */
    @DeleteMapping("/{notificationId}")
    public ResponseEntity<Map<String, String>> deleteNotification(@PathVariable Long notificationId) {
        log.info("Deleting notification {}", notificationId);
        notificationService.deleteNotification(notificationId);
        return ResponseEntity.ok(Map.of("message", "Notification deleted"));
    }

    /**
     * Send test notification (for testing purposes)
     */
    @PostMapping("/test/farmer/{farmerId}")
    public ResponseEntity<Map<String, String>> sendTestNotification(
            @PathVariable Long farmerId,
            @RequestParam(defaultValue = "Test Notification") String title,
            @RequestParam(defaultValue = "This is a test notification") String message,
            @RequestParam(defaultValue = "GENERAL") NotificationType type) {
        
        log.info("Sending test notification to farmer {}", farmerId);
        notificationService.sendNotificationAsync(farmerId, title, message, type, null);
        return ResponseEntity.ok(Map.of("message", "Test notification sent"));
    }

    /**
     * Broadcast test notification to all farmers
     */
    @PostMapping("/test/broadcast")
    public ResponseEntity<Map<String, String>> broadcastTestNotification(
            @RequestParam(defaultValue = "Broadcast Test") String title,
            @RequestParam(defaultValue = "This is a broadcast test") String message,
            @RequestParam(defaultValue = "GENERAL") NotificationType type) {
        
        log.info("Broadcasting test notification to all farmers");
        notificationService.broadcastToAllFarmersAsync(title, message, type);
        return ResponseEntity.ok(Map.of("message", "Broadcast notification sent"));
    }

    /**
     * Manually trigger real-time weather update for all farmers
     */
    @PostMapping("/trigger/weather")
    public ResponseEntity<Map<String, String>> triggerWeatherUpdate() {
        log.info("Manually triggering weather update");
        weatherService.sendWeatherUpdatesToAllFarmers();
        return ResponseEntity.ok(Map.of("message", "Weather update sent to all farmers"));
    }

    /**
     * Manually trigger price update for all farmers
     */
    @PostMapping("/trigger/price")
    public ResponseEntity<Map<String, String>> triggerPriceUpdate() {
        log.info("Manually triggering price update");
        priceService.sendPriceUpdatesToAllFarmers();
        return ResponseEntity.ok(Map.of("message", "Price update sent to all farmers"));
    }

    /**
     * Manually check for hazards and send alerts
     */
    @PostMapping("/trigger/hazard-check")
    public ResponseEntity<Map<String, String>> triggerHazardCheck() {
        log.info("Manually triggering hazard check");
        weatherService.checkAndSendHazardAlerts();
        return ResponseEntity.ok(Map.of("message", "Hazard check completed"));
    }
    
    /**
     * REAL-TIME: Fetch live weather from Open-Meteo API and send notification synchronously
     */
    @PostMapping("/realtime/weather/{farmerId}")
    public ResponseEntity<Map<String, Object>> sendRealtimeWeatherNotification(@PathVariable Long farmerId) {
        try {
            log.info("🌤️ Fetching REAL-TIME weather from Open-Meteo API for farmer {}", farmerId);
            
            // Call Open-Meteo API for Dhaka, Bangladesh
            String url = WEATHER_API_URL + "?latitude=23.8103&longitude=90.4125" +
                    "&current_weather=true" +
                    "&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max" +
                    "&timezone=Asia/Dhaka";
            
            String response = restTemplate.getForObject(url, String.class);
            JsonNode weatherData = objectMapper.readTree(response);
            
            // Extract real-time weather data
            JsonNode current = weatherData.get("current_weather");
            double currentTemp = current.get("temperature").asDouble();
            double windSpeed = current.get("windspeed").asDouble();
            
            JsonNode daily = weatherData.get("daily");
            double maxTemp = daily.get("temperature_2m_max").get(0).asDouble();
            double minTemp = daily.get("temperature_2m_min").get(0).asDouble();
            double precipitation = daily.get("precipitation_sum").get(0).asDouble();
            
            // Create notification message
            String title = "🌤️ Today's Weather Update";
            String message = String.format(
                "Current: %.1f°C | High: %.1f°C | Low: %.1f°C\n" +
                "Wind: %.1f km/h | Rain: %.1fmm\n" +
                "Plan your farming activities accordingly!",
                currentTemp, maxTemp, minTemp, windSpeed, precipitation
            );
            
            // Save to database directly (synchronous)
            Notification notification = Notification.builder()
                    .farmerId(farmerId)
                    .title(title)
                    .message(message)
                    .type(NotificationType.WEATHER_UPDATE)
                    .read(false)
                    .timestamp(LocalDateTime.now())
                    .metadata(String.format("{\"source\":\"open-meteo\",\"temp\":%.1f,\"wind\":%.1f}", currentTemp, windSpeed))
                    .build();
            
            Notification saved = notificationRepository.save(notification);
            log.info("✅ Weather notification saved to database: ID={}", saved.getId());
            
            // Send via WebSocket
            NotificationDto dto = NotificationDto.fromEntity(saved);
            messagingTemplate.convertAndSend("/topic/notifications/farmer/" + farmerId, dto);
            messagingTemplate.convertAndSend("/topic/notifications/farmers/all", dto);
            log.info("📡 Real-time notification sent via WebSocket");
            
            Map<String, Object> result = new HashMap<>();
            result.put("success", true);
            result.put("message", "Real-time weather notification sent");
            result.put("notificationId", saved.getId());
            result.put("weatherData", Map.of(
                "temperature", currentTemp,
                "windSpeed", windSpeed,
                "maxTemp", maxTemp,
                "minTemp", minTemp,
                "precipitation", precipitation
            ));
            
            return ResponseEntity.ok(result);
            
        } catch (Exception e) {
            log.error("❌ Failed to fetch real-time weather: {}", e.getMessage());
            return ResponseEntity.internalServerError()
                    .body(Map.of("success", false, "error", e.getMessage()));
        }
    }
    
    /**
     * REAL-TIME: Check for hazardous weather conditions and send alerts
     */
    @PostMapping("/realtime/hazard-check/{farmerId}")
    public ResponseEntity<Map<String, Object>> checkRealtimeHazards(@PathVariable Long farmerId) {
        try {
            log.info("⚠️ Checking REAL-TIME hazards for farmer {}", farmerId);
            
            // Call Open-Meteo API
            String url = WEATHER_API_URL + "?latitude=23.8103&longitude=90.4125" +
                    "&current_weather=true" +
                    "&daily=precipitation_sum,wind_speed_10m_max" +
                    "&timezone=Asia/Dhaka";
            
            String response = restTemplate.getForObject(url, String.class);
            JsonNode weatherData = objectMapper.readTree(response);
            
            JsonNode current = weatherData.get("current_weather");
            double windSpeed = current.get("windspeed").asDouble();
            
            JsonNode daily = weatherData.get("daily");
            double maxWindSpeed = daily.get("wind_speed_10m_max").get(0).asDouble();
            double precipitation = daily.get("precipitation_sum").get(0).asDouble();
            
            boolean hazardDetected = false;
            String hazardMessage = "";
            
            // Check for high wind (>50 km/h)
            if (windSpeed > 50 || maxWindSpeed > 50) {
                hazardDetected = true;
                hazardMessage = String.format(
                    "⚠️ HIGH WIND ALERT!\n" +
                    "Current wind: %.1f km/h | Max expected: %.1f km/h\n" +
                    "Secure your crops, greenhouse, and equipment immediately!",
                    windSpeed, maxWindSpeed
                );
            }
            // Check for heavy rain (>50mm)
            else if (precipitation > 50) {
                hazardDetected = true;
                hazardMessage = String.format(
                    "⚠️ HEAVY RAIN ALERT!\n" +
                    "Expected rainfall: %.1fmm\n" +
                    "Prepare drainage systems and protect sensitive crops!",
                    precipitation
                );
            }
            
            if (hazardDetected) {
                // Save hazard alert
                Notification notification = Notification.builder()
                        .farmerId(farmerId)
                        .title("⚠️ Weather Hazard Alert")
                        .message(hazardMessage)
                        .type(NotificationType.HAZARD_ALERT)
                        .read(false)
                        .timestamp(LocalDateTime.now())
                        .metadata(String.format("{\"wind\":%.1f,\"rain\":%.1f}", windSpeed, precipitation))
                        .build();
                
                Notification saved = notificationRepository.save(notification);
                log.info("✅ Hazard alert saved: ID={}", saved.getId());
                
                // Send via WebSocket
                NotificationDto dto = NotificationDto.fromEntity(saved);
                messagingTemplate.convertAndSend("/topic/notifications/farmer/" + farmerId, dto);
                messagingTemplate.convertAndSend("/topic/notifications/farmers/all", dto);
                
                return ResponseEntity.ok(Map.of(
                    "success", true,
                    "hazardDetected", true,
                    "message", "Hazard alert sent",
                    "notificationId", saved.getId(),
                    "hazardData", Map.of(
                        "windSpeed", windSpeed,
                        "maxWindSpeed", maxWindSpeed,
                        "precipitation", precipitation
                    )
                ));
            } else {
                log.info("✅ No hazards detected - weather is safe");
                return ResponseEntity.ok(Map.of(
                    "success", true,
                    "hazardDetected", false,
                    "message", "Weather conditions are safe",
                    "weatherData", Map.of(
                        "windSpeed", windSpeed,
                        "precipitation", precipitation
                    )
                ));
            }
            
        } catch (Exception e) {
            log.error("❌ Failed to check hazards: {}", e.getMessage());
            return ResponseEntity.internalServerError()
                    .body(Map.of("success", false, "error", e.getMessage()));
        }
    }
}
