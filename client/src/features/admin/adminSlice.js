import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as adminApi from '../../api/adminApi';

const initialState = { users: [], vendors: [], memberships: [], loading: false, error: null };

export const fetchUsers       = createAsyncThunk('admin/fetchUsers',       async (_, { rejectWithValue }) => { try { return await adminApi.getUsers(); } catch (e) { return rejectWithValue(e.response?.data?.message); } });
export const createUser       = createAsyncThunk('admin/createUser',       async (data, { rejectWithValue }) => { try { return await adminApi.createUser(data); } catch (e) { return rejectWithValue(e.response?.data?.message); } });
export const updateUser       = createAsyncThunk('admin/updateUser',       async ({ id, data }, { rejectWithValue }) => { try { return await adminApi.updateUser(id, data); } catch (e) { return rejectWithValue(e.response?.data?.message); } });
export const deleteUser       = createAsyncThunk('admin/deleteUser',       async (id, { rejectWithValue }) => { try { await adminApi.deleteUser(id); return id; } catch (e) { return rejectWithValue(e.response?.data?.message); } });
export const fetchAdminVendors = createAsyncThunk('admin/fetchVendors',   async (_, { rejectWithValue }) => { try { return await adminApi.getVendors(); } catch (e) { return rejectWithValue(e.response?.data?.message); } });
export const createVendor     = createAsyncThunk('admin/createVendor',     async (data, { rejectWithValue }) => { try { return await adminApi.createVendor(data); } catch (e) { return rejectWithValue(e.response?.data?.message); } });
export const updateVendor     = createAsyncThunk('admin/updateVendor',     async ({ id, data }, { rejectWithValue }) => { try { return await adminApi.updateVendor(id, data); } catch (e) { return rejectWithValue(e.response?.data?.message); } });
export const deleteVendor     = createAsyncThunk('admin/deleteVendor',     async (id, { rejectWithValue }) => { try { await adminApi.deleteVendor(id); return id; } catch (e) { return rejectWithValue(e.response?.data?.message); } });
export const fetchMemberships = createAsyncThunk('admin/fetchMemberships', async (_, { rejectWithValue }) => { try { return await adminApi.getMemberships(); } catch (e) { return rejectWithValue(e.response?.data?.message); } });
export const addMembership    = createAsyncThunk('admin/addMembership',    async (data, { rejectWithValue }) => { try { return await adminApi.addMembership(data); } catch (e) { return rejectWithValue(e.response?.data?.message); } });
export const updateMembership = createAsyncThunk('admin/updateMembership', async ({ membershipNumber, data }, { rejectWithValue }) => { try { return await adminApi.updateMembership(membershipNumber, data); } catch (e) { return rejectWithValue(e.response?.data?.message); } });

const adminSlice = createSlice({
  name: 'admin',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending,          (s)    => { s.loading = true; })
      .addCase(fetchUsers.fulfilled,        (s, a) => { s.loading = false; s.users = a.payload; })
      .addCase(createUser.fulfilled,        (s, a) => { s.users.push(a.payload); })
      .addCase(updateUser.fulfilled,        (s, a) => { s.users = s.users.map(u => u._id === a.payload._id ? a.payload : u); })
      .addCase(deleteUser.fulfilled,        (s, a) => { s.users = s.users.filter(u => u._id !== a.payload); })
      .addCase(fetchAdminVendors.pending,   (s)    => { s.loading = true; })
      .addCase(fetchAdminVendors.fulfilled, (s, a) => { s.loading = false; s.vendors = a.payload; })
      .addCase(createVendor.fulfilled,      (s, a) => { s.vendors.push(a.payload); })
      .addCase(updateVendor.fulfilled,      (s, a) => { s.vendors = s.vendors.map(v => v._id === a.payload._id ? a.payload : v); })
      .addCase(deleteVendor.fulfilled,      (s, a) => { s.vendors = s.vendors.filter(v => v._id !== a.payload); })
      .addCase(fetchMemberships.fulfilled,  (s, a) => { s.loading = false; s.memberships = a.payload; })
      .addCase(addMembership.fulfilled,     (s, a) => { s.memberships.unshift(a.payload); })
      .addCase(updateMembership.fulfilled,  (s, a) => { s.memberships = s.memberships.map(m => m.membershipNumber === a.payload.membershipNumber ? a.payload : m); })
      .addMatcher((action) => action.type.endsWith('/rejected'), (s, a) => { s.loading = false; s.error = a.payload; });
  },
});

export default adminSlice.reducer;
