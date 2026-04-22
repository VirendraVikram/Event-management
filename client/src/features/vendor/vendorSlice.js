import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as vendorApi from '../../api/vendorApi';

const initialState = { vendors: [], selectedVendor: null, loading: false, error: null };

export const fetchVendors = createAsyncThunk('vendor/fetchAll', async (category, { rejectWithValue }) => {
  try { return await vendorApi.getVendors(category); }
  catch (err) { return rejectWithValue(err.response?.data?.message || 'Failed to fetch vendors'); }
});

export const fetchVendorById = createAsyncThunk('vendor/fetchById', async (id, { rejectWithValue }) => {
  try { return await vendorApi.getVendorById(id); }
  catch (err) { return rejectWithValue(err.response?.data?.message || 'Failed to fetch vendor'); }
});

const vendorSlice = createSlice({
  name: 'vendor',
  initialState,
  reducers: { clearSelectedVendor: (state) => { state.selectedVendor = null; } },
  extraReducers: (builder) => {
    builder
      .addCase(fetchVendors.pending,       (s)    => { s.loading = true; s.error = null; })
      .addCase(fetchVendors.fulfilled,     (s, a) => { s.loading = false; s.vendors = a.payload; })
      .addCase(fetchVendors.rejected,      (s, a) => { s.loading = false; s.error = a.payload; })
      .addCase(fetchVendorById.pending,    (s)    => { s.loading = true; })
      .addCase(fetchVendorById.fulfilled,  (s, a) => { s.loading = false; s.selectedVendor = a.payload; })
      .addCase(fetchVendorById.rejected,   (s, a) => { s.loading = false; s.error = a.payload; });
  },
});

export const { clearSelectedVendor } = vendorSlice.actions;
export default vendorSlice.reducer;
