import axiosInstance from './axiosInstance';
import { API_ENDPOINTS } from '../utils/constants';

export const adminLogin   = (data) => axiosInstance.post(API_ENDPOINTS.AUTH.ADMIN_LOGIN,   data).then(r => r.data);
export const vendorLogin  = (data) => axiosInstance.post(API_ENDPOINTS.AUTH.VENDOR_LOGIN,  data).then(r => r.data);
export const userLogin    = (data) => axiosInstance.post(API_ENDPOINTS.AUTH.USER_LOGIN,    data).then(r => r.data);
export const vendorSignup = (data) => axiosInstance.post(API_ENDPOINTS.AUTH.VENDOR_SIGNUP, data).then(r => r.data);
export const userSignup   = (data) => axiosInstance.post(API_ENDPOINTS.AUTH.USER_SIGNUP,   data).then(r => r.data);
