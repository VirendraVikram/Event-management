import axiosInstance from './axiosInstance';

export const getVendors    = (category) => axiosInstance.get('/vendors', { params: category ? { category } : {} }).then(r => r.data.data);
export const getVendorById = (id)       => axiosInstance.get(`/vendors/${id}`).then(r => r.data.data);
export const updateVendor  = (id, data) => axiosInstance.put(`/vendors/${id}`, data).then(r => r.data.data);
export const deleteVendor  = (id)       => axiosInstance.delete(`/vendors/${id}`).then(r => r.data);
