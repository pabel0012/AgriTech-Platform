package com.example.assignment.notification.service;

import com.example.assignment.auth.entity.Role;
import com.example.assignment.auth.repository.UserRepository;
import com.example.assignment.notification.entity.NotificationType;
import com.example.assignment.notification.repository.NotificationRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.Random;
import java.util.concurrent.CompletableFuture;

@Service
@RequiredArgsConstructor
@Slf4j
public class PriceNotificationService {

    private final UserRepository userRepository;
    private final NotificationRepository notificationRepository;
    private final Random random = new Random();

    // Sample products with base prices (in BDT per kg)
    private static final Map<String, Double> PRODUCT_PRICES = Map.of(
            "Rice", 50.0,
            "Wheat", 40.0,
            "Potato", 25.0,
            "Tomato", 60.0,
            "Onion", 35.0,
            "Jute", 45.0,
            "Corn", 30.0,
            "Lentils", 80.0
    );

    /**
     * Send price updates to all farmers
     */
    @Async("notificationTaskExecutor")
    public void sendPriceUpdatesToAllFarmers() {
        List<Long> farmerIds = userRepository.findAll()
                .stream()
                .filter(user -> user.getRole() == Role.FARMER)
                .map(user -> user.getId())
                .toList();

        // Generate price update for a random product
        String product = PRODUCT_PRICES.keySet().stream()
                .skip(random.nextInt(PRODUCT_PRICES.size()))
                .findFirst()
                .orElse("Rice");

        double basePrice = PRODUCT_PRICES.get(product);
        double priceChange = (random.nextDouble() * 10) - 5; // -5 to +5 BDT change
        double newPrice = basePrice + priceChange;
        String changeIndicator = priceChange > 0 ? "↑" : "↓";
        String changeColor = priceChange > 0 ? "increased" : "decreased";

        String message = String.format(
                "%s price %s %s by ৳%.2f. New market rate: ৳%.2f/kg. " +
                "%s is a good time to %s!",
                product,
                changeColor,
                changeIndicator,
                Math.abs(priceChange),
                newPrice,
                priceChange > 0 ? "Now" : "Consider holding",
                priceChange > 0 ? "sell" : "buy more"
        );

        farmerIds.forEach(farmerId -> {
            sendPriceUpdateToFarmer(farmerId, product, message);
        });

        log.info("Price update sent to {} farmers for {}", farmerIds.size(), product);
    }

    /**
     * Send price update to specific farmer
     */
    @Async("notificationTaskExecutor")
    public CompletableFuture<Void> sendPriceUpdateToFarmer(Long farmerId, String product, String message) {
        return CompletableFuture.runAsync(() -> {
            try {
                com.example.assignment.notification.entity.Notification notification = com.example.assignment.notification.entity.Notification.builder()
                        .farmerId(farmerId)
                        .title(product + " Market Price Update")
                        .message(message)
                        .type(NotificationType.PRICE_UPDATE)
                        .read(false)
                        .build();

                notificationRepository.save(notification);
                log.info("Price notification sent to farmer {} for {}", farmerId, product);
            } catch (Exception e) {
                log.error("Error sending price notification to farmer {}: {}", farmerId, e.getMessage());
            }
        });
    }

    /**
     * Send custom price alert to specific farmer
     */
    @Async("notificationTaskExecutor")
    public CompletableFuture<Void> sendCustomPriceAlert(Long farmerId, String title, String message) {
        return CompletableFuture.runAsync(() -> {
            try {
                com.example.assignment.notification.entity.Notification notification = com.example.assignment.notification.entity.Notification.builder()
                        .farmerId(farmerId)
                        .title(title)
                        .message(message)
                        .type(NotificationType.PRICE_UPDATE)
                        .read(false)
                        .build();

                notificationRepository.save(notification);
                log.info("Custom price alert sent to farmer {}", farmerId);
            } catch (Exception e) {
                log.error("Error sending custom price alert to farmer {}: {}", farmerId, e.getMessage());
            }
        });
    }
}
