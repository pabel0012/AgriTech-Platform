package com.example.assignment.notification.dto;

import com.example.assignment.notification.entity.Notification;
import com.example.assignment.notification.entity.NotificationType;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class NotificationDto {
    private Long id;
    private Long farmerId;
    private String title;
    private String message;
    private NotificationType type;
    private Boolean read;
    private LocalDateTime timestamp;
    private String metadata;
    
    public static NotificationDto fromEntity(Notification notification) {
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
