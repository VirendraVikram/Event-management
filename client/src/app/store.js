import { configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import { combineReducers } from '@reduxjs/toolkit';

import authReducer   from '../features/auth/authSlice';
import vendorReducer from '../features/vendor/vendorSlice';
import productReducer from '../features/product/productSlice';
import cartReducer   from '../features/cart/cartSlice';
import orderReducer  from '../features/order/orderSlice';
import adminReducer  from '../features/admin/adminSlice';

const cartPersistConfig = { key: 'cart', storage, whitelist: ['items', 'grandTotal'] };
const authPersistConfig = { key: 'auth', storage, whitelist: ['user', 'token', 'role'] };

const rootReducer = combineReducers({
  auth:    persistReducer(authPersistConfig, authReducer),
  cart:    persistReducer(cartPersistConfig, cartReducer),
  vendor:  vendorReducer,
  product: productReducer,
  order:   orderReducer,
  admin:   adminReducer,
});

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: { ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER] },
    }),
});

export const persistor = persistStore(store);
export default store;
