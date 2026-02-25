import api from './axios';

export const getAllStartups = () => api.get('/startups');
export const getStartupById = (id) => api.get(`/startups/${id}`);
export const createStartup = (data) => api.post('/startups', data);
export const updateStartup = (id, data) => api.put(`/startups/${id}`, data);
export const deleteStartup = (id) => api.delete(`/startups/${id}`);
export const assignMentor = (startupId, mentorId) => api.put(`/startups/${startupId}/mentor/${mentorId}`);
export const getStartupFundings = (id) => api.get(`/startups/${id}/fundings`);
