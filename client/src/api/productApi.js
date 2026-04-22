import axiosInstance from './axiosInstance';

export const getProductsByVendor = (vendorId) =>
  axiosInstance.get(`/products/vendor/${vendorId}`).then(r => r.data.data);

export const addProduct = (formData) =>
  axiosInstance.post('/products', formData, { headers: { 'Content-Type': 'multipart/form-data' } }).then(r => r.data.data);

export const updateProduct = (id, formData) =>
  axiosInstance.put(`/products/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } }).then(r => r.data.data);

export const deleteProduct = (id) =>
  axiosInstance.delete(`/products/${id}`).then(r => r.data);
