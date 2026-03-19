import { configureStore } from '@reduxjs/toolkit';
import { api } from '../services/api';
import cartReducer from '../features/cart/cartSlice';
import authReducer from '../features/auth/authSlice';
import { saveCartToStorage } from '../utils/cartStorage';

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    auth: authReducer,
    [api.reducerPath]: api.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(api.middleware),
});

store.subscribe(() => {
  saveCartToStorage(store.getState().cart.items);
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;