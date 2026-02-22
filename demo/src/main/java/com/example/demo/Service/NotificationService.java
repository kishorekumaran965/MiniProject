package com.example.demo.Service;

import com.example.demo.DTO.NotificationResponseDTO;
import com.example.demo.Entity.User;
import java.util.List;

public interface NotificationService {
    void createNotification(User recipient, String content, String type);

    List<NotificationResponseDTO> getNotificationsForUser(Long userId);

    List<NotificationResponseDTO> getUnreadNotificationsForUser(Long userId);

    void markAsRead(Long notificationId);

    void markAllAsRead(Long userId);
}
