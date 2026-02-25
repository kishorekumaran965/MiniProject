import api from './axios';

export const getAllMentors = () => api.get('/mentors');
export const getMentorById = (id) => api.get(`/mentors/${id}`);
export const getMentorByUserId = (userId) => api.get(`/mentors/user/${userId}`);
export const getPendingMentors = () => api.get('/mentors/pending');
export const createMentor = (data) => api.post('/mentors', data);
export const updateMentor = (id, data) => api.put(`/mentors/${id}`, data);
export const deleteMentor = (id) => api.delete(`/mentors/${id}`);
export const approveMentor = (id, status) => api.put(`/mentors/${id}/approve?status=${status}`);
