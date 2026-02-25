import api from './axios';

export const getNotifications = (userId) => api.get(`/notifications/user/${userId}`);
export const getUnreadNotifications = (userId) => api.get(`/notifications/user/${userId}/unread`);
export const markNotificationRead = (id) => api.put(`/notifications/${id}/read`);
export const markAllNotificationsRead = (userId) => api.put(`/notifications/user/${userId}/read-all`);
