import { createSlice } from '@reduxjs/toolkit';

const calcTotal = (items) => items.reduce((sum, item) => sum + item.price * item.quantity, 0);

const initialState = { items: [], grandTotal: 0 };

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem(state, action) {
      const { productId, name, price, vendorId, imageUrl } = action.payload;
      const existing = state.items.find(i => i.productId === productId);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ productId, name, price, vendorId, imageUrl, quantity: 1 });
      }
      state.grandTotal = calcTotal(state.items);
    },
    removeItem(state, action) {
      state.items = state.items.filter(i => i.productId !== action.payload);
      state.grandTotal = calcTotal(state.items);
    },
    updateQuantity(state, action) {
      const { productId, quantity } = action.payload;
      const item = state.items.find(i => i.productId === productId);
      if (item) {
        item.quantity = Math.max(1, quantity);
      }
      state.grandTotal = calcTotal(state.items);
    },
    clearCart(state) {
      state.items = [];
      state.grandTotal = 0;
    },
  },
});

export const { addItem, removeItem, updateQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
