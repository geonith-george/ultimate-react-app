// import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
// import { authAPI } from '../services/authAPI';
// import { LOCAL_STORAGE_KEYS } from '@/app/config/constants';

// // Async thunks
// export const loginUser = createAsyncThunk(
//   'auth/login',
//   async (credentials, { rejectWithValue }) => {
//     try {
//       const response = await authAPI.login(credentials);
//       localStorage.setItem(LOCAL_STORAGE_KEYS.TOKEN, response.data.token);
//       localStorage.setItem(LOCAL_STORAGE_KEYS.USER, JSON.stringify(response.data.user));
//       return response.data;
//     } catch (error) {
//       return rejectWithValue(error.response?.data?.message || 'Login failed');
//     }
//   }
// );

// export const registerUser = createAsyncThunk(
//   'auth/register',
//   async (userData, { rejectWithValue }) => {
//     try {
//       const response = await authAPI.register(userData);
//       return response.data;
//     } catch (error) {
//       return rejectWithValue(error.response?.data?.message || 'Registration failed');
//     }
//   }
// );

// const initialState = {
//   user: JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEYS.USER) || 'null'),
//   token: localStorage.getItem(LOCAL_STORAGE_KEYS.TOKEN),
//   isAuthenticated: !!localStorage.getItem(LOCAL_STORAGE_KEYS.TOKEN),
//   isLoading: false,
//   error: null,
// };

// const authSlice = createSlice({
//   name: 'auth',
//   initialState,
//   reducers: {
//     logout: (state) => {
//       state.user = null;
//       state.token = null;
//       state.isAuthenticated = false;
//       localStorage.removeItem(LOCAL_STORAGE_KEYS.TOKEN);
//       localStorage.removeItem(LOCAL_STORAGE_KEYS.USER);
//     },
//     clearError: (state) => {
//       state.error = null;
//     },
//   },
//   extraReducers: (builder) => {
//     builder
//       // Login
//       .addCase(loginUser.pending, (state) => {
//         state.isLoading = true;
//         state.error = null;
//       })
//       .addCase(loginUser.fulfilled, (state, action) => {
//         state.isLoading = false;
//         state.user = action.payload.user;
//         state.token = action.payload.token;
//         state.isAuthenticated = true;
//         state.error = null;
//       })
//       .addCase(loginUser.rejected, (state, action) => {
//         state.isLoading = false;
//         state.error = action.payload;
//       })
//       // Register
//       .addCase(registerUser.pending, (state) => {
//         state.isLoading = true;
//         state.error = null;
//       })
//       .addCase(registerUser.fulfilled, (state, action) => {
//         state.isLoading = false;
//         state.error = null;
//       })
//       .addCase(registerUser.rejected, (state, action) => {
//         state.isLoading = false;
//         state.error = action.payload;
//       });
//   },
// });

// export const { logout, clearError } = authSlice.actions;
// export default authSlice.reducer;

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { LOCAL_STORAGE_KEYS } from '@/app/config/constants';

// SUPER SIMPLE login - always returns true
export const loginUser = createAsyncThunk(
  'auth/login',
  async () => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const user = {
      id: '1',
      name: 'Test User',
      email: 'test@example.com',
      role: 'user',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    localStorage.setItem(LOCAL_STORAGE_KEYS.TOKEN, 'fake-token');
    localStorage.setItem(LOCAL_STORAGE_KEYS.USER, JSON.stringify(user));
    
    return { user, token: 'fake-token' };
  }
);

export const registerUser = createAsyncThunk(
  'auth/register',
  async () => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return { message: 'User registered' };
  }
);

const initialState = {
  user: JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEYS.USER) || 'null'),
  token: localStorage.getItem(LOCAL_STORAGE_KEYS.TOKEN),
  isAuthenticated: !!localStorage.getItem(LOCAL_STORAGE_KEYS.TOKEN),
  isLoading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      localStorage.removeItem(LOCAL_STORAGE_KEYS.TOKEN);
      localStorage.removeItem(LOCAL_STORAGE_KEYS.USER);
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
      })
      .addCase(registerUser.fulfilled, (state) => {
        state.isLoading = false;
      });
  },
});

export const { logout, clearError } = authSlice.actions;
export default authSlice.reducer;