// import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
// import { loginApi } from '../lib/auth';

// export const login = createAsyncThunk(
//   'auth/login',
//   async ({ email, password }, { rejectWithValue }) => {
//     try {
//       const user = await loginApi(email, password);
//       if (!user) return rejectWithValue('Invalid credentials');
//       return user;
//     } catch (err) {
//       return rejectWithValue(err.message || 'Network error');
//     }
//   }
// );

// const authSlice = createSlice({
//   name: 'auth',
//   initialState: { user: null, status: 'idle', error: null },
//   reducers: {
//     logout(state) {
//       state.user = null;
//       state.status = 'idle';
//       state.error = null;
//     }
//   },
//   extraReducers: (builder) =>
//     builder
//       .addCase(login.pending, (state) => {
//         state.status = 'loading';
//         state.error = null;
//       })
//       .addCase(login.fulfilled, (state, action) => {
//         state.status = 'succeeded';
//         state.user = action.payload;
//       })
//       .addCase(login.rejected, (state, action) => {
//         state.status = 'failed';
//         state.error = action.payload || action.error.message;
//       })
// });

// export const { logout } = authSlice.actions;
// export default authSlice.reducer;



export const 