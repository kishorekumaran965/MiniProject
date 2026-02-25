package com.example.demo.Service;

import com.example.demo.DTO.NotificationResponseDTO;
import com.example.demo.Entity.Notification;
import com.example.demo.Entity.User;
import com.example.demo.Repositary.NotificationRepositary;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class NotificationServiceImpl implements NotificationService {

    @Autowired
    private NotificationRepositary notificationRepositary;

    @Override
    public void createNotification(User recipient, String content, String type) {
        System.out
                .println("DEBUG: Creating notification for user: " + (recipient != null ? recipient.getId() : "NULL"));
        Notification notification = new Notification();
        notification.setRecipient(recipient);
        notification.setContent(content);
        notification.setType(type);
        notificationRepositary.save(notification);
        System.out.println("DEBUG: Notification saved locally.");
    }

    @Override
    public List<NotificationResponseDTO> getNotificationsForUser(Long userId) {
        return notificationRepositary.findByRecipientIdOrderByCreatedAtDesc(userId).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public List<NotificationResponseDTO> getUnreadNotificationsForUser(Long userId) {
        return notificationRepositary.findByRecipientIdAndIsReadFalse(userId).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Override
    public void markAsRead(Long notificationId) {
        notificationRepositary.findById(notificationId).ifPresent(n -> {
            n.setRead(true);
            notificationRepositary.save(n);
        });
    }

    @Override
    public void markAllAsRead(Long userId) {
        List<Notification> unread = notificationRepositary.findByRecipientIdAndIsReadFalse(userId);
        unread.forEach(n -> n.setRead(true));
        notificationRepositary.saveAll(unread);
    }

    private NotificationResponseDTO convertToDTO(Notification notification) {
        return new NotificationResponseDTO(
                notification.getId(),
                notification.getContent(),
                notification.getType(),
                notification.isRead(),
                notification.getCreatedAt());
    }
}
