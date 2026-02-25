import api from './axios';

export const getAllPatents = () => api.get('/patents');
export const getPatentById = (id) => api.get(`/patents/${id}`);
export const createPatent = (data) => api.post('/patents', data);
export const updatePatent = (id, data) => api.put(`/patents/${id}`, data);
export const deletePatent = (id) => api.delete(`/patents/${id}`);
