import api from './axios';

export const getAllUsers = () => api.get('/users');
export const getUserById = (id) => api.get(`/users/${id}`);
export const getUserStartups = (id) => api.get(`/users/${id}/startups`);
export const getUserProjects = (id) => api.get(`/users/${id}/projects`);
export const updateUser = (id, data) => api.put(`/users/${id}`, data);
export const deleteUser = (id) => api.delete(`/users/${id}`);
