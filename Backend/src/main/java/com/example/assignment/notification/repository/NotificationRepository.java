package com.example.assignment.notification.repository;

import com.example.assignment.notification.entity.Notification;
import com.example.assignment.notification.entity.NotificationType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface NotificationRepository extends JpaRepository<Notification, Long> {
    
    List<Notification> findByFarmerIdOrderByTimestampDesc(Long farmerId);
    
    List<Notification> findByFarmerIdAndReadFalseOrderByTimestampDesc(Long farmerId);
    
    Long countByFarmerIdAndReadFalse(Long farmerId);
    
    @Modifying
    @Query("UPDATE Notification n SET n.read = true WHERE n.farmerId = :farmerId AND n.read = false")
    void markAllAsReadForFarmer(Long farmerId);
    
    List<Notification> findByFarmerIdAndTypeOrderByTimestampDesc(Long farmerId, NotificationType type);
    
    @Modifying
    @Query("DELETE FROM Notification n WHERE n.timestamp < :cutoffDate")
    void deleteOldNotifications(LocalDateTime cutoffDate);
}
