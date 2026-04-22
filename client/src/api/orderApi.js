import axiosInstance from './axiosInstance';

export const placeOrder    = (data)        => axiosInstance.post('/orders', data).then(r => r.data.data);
export const getMyOrders   = ()            => axiosInstance.get('/orders/my').then(r => r.data.data);
export const getVendorOrders = ()          => axiosInstance.get('/orders/vendor').then(r => r.data.data);
export const updateStatus  = (id, status)  => axiosInstance.put(`/orders/${id}/status`, { status }).then(r => r.data.data);
export const deleteOrder   = (id)          => axiosInstance.delete(`/orders/${id}`).then(r => r.data);
