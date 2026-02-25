import api from './axios';

export const getAllApplications = () => api.get('/funding-applications');
export const getApplicationsByInvestor = (investorId) => api.get(`/funding-applications/investor/${investorId}`);
export const getApplicationsByStartup = (startupId) => api.get(`/funding-applications/startup/${startupId}`);
export const applyForFunding = (data) => api.post('/funding-applications', data);
export const updateApplicationStatus = (id, status) => api.put(`/funding-applications/${id}/status?status=${status}`);
