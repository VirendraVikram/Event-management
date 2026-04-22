import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as productApi from '../../api/productApi';

const initialState = { products: [], loading: false, error: null };

export const fetchProductsByVendor = createAsyncThunk('product/byVendor', async (vendorId, { rejectWithValue }) => {
  try { return await productApi.getProductsByVendor(vendorId); }
  catch (err) { return rejectWithValue(err.response?.data?.message || 'Failed to fetch products'); }
});

export const addProduct = createAsyncThunk('product/add', async (formData, { rejectWithValue }) => {
  try { return await productApi.addProduct(formData); }
  catch (err) { return rejectWithValue(err.response?.data?.message || 'Failed to add product'); }
});

export const updateProduct = createAsyncThunk('product/update', async ({ id, formData }, { rejectWithValue }) => {
  try { return await productApi.updateProduct(id, formData); }
  catch (err) { return rejectWithValue(err.response?.data?.message || 'Failed to update product'); }
});

export const deleteProduct = createAsyncThunk('product/delete', async (id, { rejectWithValue }) => {
  try { await productApi.deleteProduct(id); return id; }
  catch (err) { return rejectWithValue(err.response?.data?.message || 'Failed to delete product'); }
});

const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProductsByVendor.pending,   (s)    => { s.loading = true; s.error = null; })
      .addCase(fetchProductsByVendor.fulfilled, (s, a) => { s.loading = false; s.products = a.payload; })
      .addCase(fetchProductsByVendor.rejected,  (s, a) => { s.loading = false; s.error = a.payload; })
      .addCase(addProduct.fulfilled,    (s, a) => { s.products.unshift(a.payload); })
      .addCase(updateProduct.fulfilled, (s, a) => { s.products = s.products.map(p => p._id === a.payload._id ? a.payload : p); })
      .addCase(deleteProduct.fulfilled, (s, a) => { s.products = s.products.filter(p => p._id !== a.payload); });
  },
});

export default productSlice.reducer;
