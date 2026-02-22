package com.example.demo.Service;

import com.example.demo.DTO.MessageRequestDTO;
import com.example.demo.DTO.MessageResponseDTO;
import com.example.demo.Entity.Message;
import com.example.demo.Entity.User;
import com.example.demo.Repositary.MessageRepositary;
import com.example.demo.Repositary.UserRepositary;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class MessageServiceImpl implements MessageService {

        private final MessageRepositary messageRepository;
        private final UserRepositary userRepository;
        private final NotificationService notificationService;

        @Override
        public MessageResponseDTO sendMessage(MessageRequestDTO request, String senderEmail) {
                User sender = userRepository.findByEmail(senderEmail)
                                .orElseThrow(() -> new RuntimeException("Sender not found"));

                User receiver = userRepository.findById(request.getReceiverId())
                                .orElseThrow(() -> new RuntimeException("Receiver not found"));

                Message message = new Message();
                message.setSender(sender);
                message.setReceiver(receiver);
                message.setContent(request.getContent());

                Message savedMessage = messageRepository.save(message);

                // Notify receiver
                notificationService.createNotification(
                                receiver,
                                "New message from " + sender.getName(),
                                "NEW_MESSAGE");

                return convertToDTO(savedMessage);
        }

        @Override
        public List<MessageResponseDTO> getConversation(Long otherUserId, String currentUserEmail) {
                User currentUser = userRepository.findByEmail(currentUserEmail)
                                .orElseThrow(() -> new RuntimeException("User not found"));

                User otherUser = userRepository.findById(otherUserId)
                                .orElseThrow(() -> new RuntimeException("Other user not found"));

                List<Message> messages = messageRepository
                                .findBySenderAndReceiverOrReceiverAndSenderOrderByTimestampAsc(
                                                currentUser, otherUser, currentUser, otherUser);

                return messages.stream()
                                .map(this::convertToDTO)
                                .collect(Collectors.toList());
        }

        @Override
        public void markAsRead(Long messageId) {
                Message message = messageRepository.findById(messageId)
                                .orElseThrow(() -> new RuntimeException("Message not found"));
                message.setRead(true);
                messageRepository.save(message);
        }

        private MessageResponseDTO convertToDTO(Message message) {
                MessageResponseDTO dto = new MessageResponseDTO();
                dto.setId(message.getId());
                dto.setSenderId(message.getSender().getId());
                dto.setSenderName(message.getSender().getName());
                dto.setReceiverId(message.getReceiver().getId());
                dto.setReceiverName(message.getReceiver().getName());
                dto.setContent(message.getContent());
                dto.setTimestamp(message.getTimestamp());
                dto.setRead(message.isRead());
                return dto;
        }
}
