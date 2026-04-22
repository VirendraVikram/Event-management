import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as orderApi from '../../api/orderApi';

const initialState = { orders: [], loading: false, error: null };

export const placeOrder = createAsyncThunk('order/place', async (orderData, { rejectWithValue }) => {
  try { return await orderApi.placeOrder(orderData); }
  catch (err) { return rejectWithValue(err.response?.data?.message || 'Failed to place order'); }
});

export const fetchMyOrders = createAsyncThunk('order/fetchMy', async (_, { rejectWithValue }) => {
  try { return await orderApi.getMyOrders(); }
  catch (err) { return rejectWithValue(err.response?.data?.message || 'Failed to fetch orders'); }
});

export const fetchVendorOrders = createAsyncThunk('order/fetchVendor', async (_, { rejectWithValue }) => {
  try { return await orderApi.getVendorOrders(); }
  catch (err) { return rejectWithValue(err.response?.data?.message || 'Failed to fetch orders'); }
});

export const updateOrderStatus = createAsyncThunk('order/updateStatus', async ({ id, status }, { rejectWithValue }) => {
  try { return await orderApi.updateStatus(id, status); }
  catch (err) { return rejectWithValue(err.response?.data?.message || 'Failed to update status'); }
});

export const deleteOrder = createAsyncThunk('order/delete', async (id, { rejectWithValue }) => {
  try { await orderApi.deleteOrder(id); return id; }
  catch (err) { return rejectWithValue(err.response?.data?.message || 'Failed to delete order'); }
});

const orderSlice = createSlice({
  name: 'order',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(placeOrder.pending,          (s)    => { s.loading = true; s.error = null; })
      .addCase(placeOrder.fulfilled,        (s, a) => { s.loading = false; s.orders.unshift(a.payload); })
      .addCase(placeOrder.rejected,         (s, a) => { s.loading = false; s.error = a.payload; })
      .addCase(fetchMyOrders.pending,       (s)    => { s.loading = true; })
      .addCase(fetchMyOrders.fulfilled,     (s, a) => { s.loading = false; s.orders = a.payload; })
      .addCase(fetchMyOrders.rejected,      (s, a) => { s.loading = false; s.error = a.payload; })
      .addCase(fetchVendorOrders.pending,   (s)    => { s.loading = true; })
      .addCase(fetchVendorOrders.fulfilled, (s, a) => { s.loading = false; s.orders = a.payload; })
      .addCase(fetchVendorOrders.rejected,  (s, a) => { s.loading = false; s.error = a.payload; })
      .addCase(updateOrderStatus.fulfilled, (s, a) => { s.orders = s.orders.map(o => o._id === a.payload._id ? a.payload : o); })
      .addCase(deleteOrder.fulfilled,       (s, a) => { s.orders = s.orders.filter(o => o._id !== a.payload); });
  },
});

export default orderSlice.reducer;
