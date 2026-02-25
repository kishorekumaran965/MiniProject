import api from './axios';

export const sendMessage = (data) => api.post('/messages', data);
export const getConversation = (otherUserId) => api.get(`/messages/conversation/${otherUserId}`);
export const markMessageAsRead = (id) => api.put(`/messages/${id}/read`);
