import axiosInstance from './axiosInstance';

export const createRequest     = (data) => axiosInstance.post('/request-items', data).then(r => r.data.data);
export const getVendorRequests = ()     => axiosInstance.get('/request-items/vendor').then(r => r.data.data);
export const getMyRequests     = ()     => axiosInstance.get('/request-items/my').then(r => r.data.data);
export const acknowledgeRequest = (id)  => axiosInstance.put(`/request-items/${id}`).then(r => r.data.data);
