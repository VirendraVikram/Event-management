import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as authApi from '../../api/authApi';
import axiosInstance from '../../api/axiosInstance';

const initialState = {
  user:    null,
  token:   null,
  role:    null,
  loading: false,
  error:   null,
};

// ─── Async Thunks ──────────────────────────────────────────────────────
export const loginAdmin = createAsyncThunk('auth/loginAdmin', async (credentials, { rejectWithValue }) => {
  try { return await authApi.adminLogin(credentials); }
  catch (err) { return rejectWithValue(err.response?.data?.message || 'Login failed'); }
});

export const loginVendor = createAsyncThunk('auth/loginVendor', async (credentials, { rejectWithValue }) => {
  try { return await authApi.vendorLogin(credentials); }
  catch (err) { return rejectWithValue(err.response?.data?.message || 'Login failed'); }
});

export const loginUser = createAsyncThunk('auth/loginUser', async (credentials, { rejectWithValue }) => {
  try { return await authApi.userLogin(credentials); }
  catch (err) { return rejectWithValue(err.response?.data?.message || 'Login failed'); }
});

export const signupVendor = createAsyncThunk('auth/signupVendor', async (data, { rejectWithValue }) => {
  try { return await authApi.vendorSignup(data); }
  catch (err) { return rejectWithValue(err.response?.data?.message || 'Signup failed'); }
});

export const signupUser = createAsyncThunk('auth/signupUser', async (data, { rejectWithValue }) => {
  try { return await authApi.userSignup(data); }
  catch (err) { return rejectWithValue(err.response?.data?.message || 'Signup failed'); }
});

// ─── Helper ────────────────────────────────────────────────────────────
const onAuthFulfilled = (state, action) => {
  state.loading = false;
  state.error   = null;
  state.token   = action.payload.token;
  state.user    = action.payload.user;
  state.role    = action.payload.user.role;
  localStorage.setItem('token', action.payload.token);
  axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${action.payload.token}`;
};

// ─── Slice ─────────────────────────────────────────────────────────────
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      state.user    = null;
      state.token   = null;
      state.role    = null;
      state.loading = false;
      state.error   = null;
      localStorage.removeItem('token');
      delete axiosInstance.defaults.headers.common['Authorization'];
    },
    clearError(state) { state.error = null; },
  },
  extraReducers: (builder) => {
    const addAuthCases = (thunk) => {
      builder
        .addCase(thunk.pending,   (s)    => { s.loading = true; s.error = null; })
        .addCase(thunk.fulfilled, onAuthFulfilled)
        .addCase(thunk.rejected,  (s, a) => { s.loading = false; s.error = a.payload; });
    };
    [loginAdmin, loginVendor, loginUser, signupVendor, signupUser].forEach(addAuthCases);
  },
});

export const { logout, clearError } = authSlice.actions;
export default authSlice.reducer;
