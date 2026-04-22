import axiosInstance from './axiosInstance';

// Users
export const getUsers    = ()          => axiosInstance.get('/admin/users').then(r => r.data.data);
export const createUser  = (data)      => axiosInstance.post('/admin/users', data).then(r => r.data.data);
export const updateUser  = (id, data)  => axiosInstance.put(`/admin/users/${id}`, data).then(r => r.data.data);
export const deleteUser  = (id)        => axiosInstance.delete(`/admin/users/${id}`).then(r => r.data);

// Vendors
export const getVendors    = ()         => axiosInstance.get('/admin/vendors').then(r => r.data.data);
export const createVendor  = (data)     => axiosInstance.post('/admin/vendors', data).then(r => r.data.data);
export const updateVendor  = (id, data) => axiosInstance.put(`/admin/vendors/${id}`, data).then(r => r.data.data);
export const deleteVendor  = (id)       => axiosInstance.delete(`/admin/vendors/${id}`).then(r => r.data);

// Memberships
export const getMemberships    = ()                          => axiosInstance.get('/admin/memberships').then(r => r.data.data);
export const addMembership     = (data)                     => axiosInstance.post('/admin/memberships', data).then(r => r.data.data);
export const updateMembership  = (membershipNumber, data)   => axiosInstance.put(`/admin/memberships/${membershipNumber}`, data).then(r => r.data.data);
