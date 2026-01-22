package com.example.assignment.notification.service;

import com.example.assignment.auth.entity.Role;
import com.example.assignment.auth.repository.UserRepository;
import com.example.assignment.notification.entity.NotificationType;
import com.example.assignment.notification.repository.NotificationRepository;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.List;
import java.util.concurrent.CompletableFuture;

@Service
@RequiredArgsConstructor
@Slf4j
public class WeatherNotificationService {

    private final UserRepository userRepository;
    private final NotificationRepository notificationRepository;
    private final RestTemplate restTemplate = new RestTemplate();
    private final ObjectMapper objectMapper = new ObjectMapper();

    private static final String WEATHER_API_URL = "https://api.open-meteo.com/v1/forecast";

    /**
     * Send weather updates to all farmers
     */
    @Async("notificationTaskExecutor")
    public void sendWeatherUpdatesToAllFarmers() {
        List<Long> farmerIds = userRepository.findAll()
                .stream()
                .filter(user -> user.getRole() == Role.FARMER)
                .map(user -> user.getId())
                .toList();

        farmerIds.forEach(this::sendWeatherUpdateToFarmer);
    }

    /**
     * Send weather update to specific farmer
     */
    @Async("notificationTaskExecutor")
    public CompletableFuture<Void> sendWeatherUpdateToFarmer(Long farmerId) {
        return CompletableFuture.runAsync(() -> {
            try {
                // Fetch weather data (using Bangladesh coordinates as example)
                String url = WEATHER_API_URL + "?latitude=23.8103&longitude=90.4125&current_weather=true&daily=temperature_2m_max,temperature_2m_min,precipitation_sum&timezone=Asia/Dhaka";
                String response = restTemplate.getForObject(url, String.class);
                JsonNode weatherData = objectMapper.readTree(response);

                JsonNode current = weatherData.get("current_weather");
                double temp = current.get("temperature").asDouble();
                double windSpeed = current.get("windspeed").asDouble();

                String message = String.format(
                        "Today's weather: Temperature %.1f°C, Wind speed %.1f km/h. Plan your farming activities accordingly!",
                        temp, windSpeed
                );

                com.example.assignment.notification.entity.Notification notification = com.example.assignment.notification.entity.Notification.builder()
                        .farmerId(farmerId)
                        .title("Today's Weather Update")
                        .message(message)
                        .type(NotificationType.WEATHER_UPDATE)
                        .read(false)
                        .build();

                notificationRepository.save(notification);
                log.info("Weather notification sent to farmer {}", farmerId);
            } catch (Exception e) {
                log.error("Error sending weather notification to farmer {}: {}", farmerId, e.getMessage());
            }
        });
    }

    /**
     * Check for hazards and send alerts
     */
    @Async("notificationTaskExecutor")
    public void checkAndSendHazardAlerts() {
        try {
            String url = WEATHER_API_URL + "?latitude=23.8103&longitude=90.4125&current_weather=true&hourly=precipitation,wind_speed_10m&timezone=Asia/Dhaka";
            String response = restTemplate.getForObject(url, String.class);
            JsonNode weatherData = objectMapper.readTree(response);

            JsonNode current = weatherData.get("current_weather");
            double windSpeed = current.get("windspeed").asDouble();

            // Check for hazardous conditions
            if (windSpeed > 50) {
                sendHazardAlert("High Wind Warning", 
                        "Strong winds detected! Secure your crops and equipment. Wind speed: " + windSpeed + " km/h");
            }

            // Check precipitation forecast
            JsonNode hourly = weatherData.get("hourly");
            if (hourly.has("precipitation")) {
                JsonNode precipitation = hourly.get("precipitation");
                double totalRain = 0;
                for (JsonNode value : precipitation) {
                    totalRain += value.asDouble();
                }
                
                if (totalRain > 50) { // Heavy rain expected
                    sendHazardAlert("Heavy Rain Alert", 
                            "Heavy rainfall expected in next 24 hours. Total: " + String.format("%.1f", totalRain) + " mm. Take precautions!");
                }
            }

        } catch (Exception e) {
            log.error("Error checking weather hazards: {}", e.getMessage());
        }
    }

    /**
     * Send hazard alert to all farmers
     */
    private void sendHazardAlert(String title, String message) {
        List<Long> farmerIds = userRepository.findAll()
                .stream()
                .filter(user -> user.getRole() == Role.FARMER)
                .map(user -> user.getId())
                .toList();

        farmerIds.forEach(farmerId -> {
            com.example.assignment.notification.entity.Notification notification = com.example.assignment.notification.entity.Notification.builder()
                    .farmerId(farmerId)
                    .title(title)
                    .message(message)
                    .type(NotificationType.HAZARD_ALERT)
                    .read(false)
                    .build();

            notificationRepository.save(notification);
        });

        log.info("Hazard alert sent to {} farmers", farmerIds.size());
    }
}
