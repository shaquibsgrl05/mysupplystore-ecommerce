import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

type User = {
  name: string;
  email: string;
};

type AuthState = {
  isAuthenticated: boolean;
  user: User | null;
};

const getInitialAuthState = (): AuthState => {
  const storedUser = localStorage.getItem('mock_user');

  if (storedUser) {
    return {
      isAuthenticated: true,
      user: JSON.parse(storedUser) as User,
    };
  }

  return {
    isAuthenticated: false,
    user: null,
  };
};

const initialState: AuthState = getInitialAuthState();

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action: PayloadAction<User>) => {
      state.isAuthenticated = true;
      state.user = action.payload;
      localStorage.setItem('mock_user', JSON.stringify(action.payload));
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      localStorage.removeItem('mock_user');
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;