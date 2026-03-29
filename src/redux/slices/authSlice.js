import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as authApi from '../../services/api/authApi';

export const login = createAsyncThunk(
    'auth/login',
    async ({ email, password }, { rejectWithValue }) => {
        try {
            const user = await authApi.login(String(email || '').trim(), String(password || '').trim());
            if (!user) return rejectWithValue('Invalid credentials')
            return user
        } catch (err) {
            return rejectWithValue(err.message || 'Network error')
        }
    }
);

export const signup = createAsyncThunk(
    'auth/signup',
    async ({ email, password, name }, { rejectWithValue }) => {
        try {
            const user = await authApi.signup(email, password, name)
            if (!user) return rejectWithValue('Signup failed')
            return user
        } catch (err) {
            if (err.code === 'USER_EXISTS' || err.message?.includes('exists')) {
                return rejectWithValue('User already exists')
            }
            return rejectWithValue(err.message || 'Network error')
        }
    }
)

const authSlice = createSlice({
    name: 'auth',
    initialState: { user: null, status: 'idle', error: null, remember: false },
    reducers: {
        logout(state) {
            state.user = null;
            state.status = 'idle';
            state.error = null;
            state.remember = false;
        }
    },
    extraReducers: (builder) =>
        builder
            .addCase(login.pending, (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addCase(login.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.user = action.payload;
                state.remember = action?.meta?.arg?.remember || false;
            })
            .addCase(login.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload || action.error.message;
            })
            .addCase(signup.pending, (state) => {
                state.status = 'loading'
                state.error = null
            })
            .addCase(signup.fulfilled, (state, action) => {
                state.status = 'succeeded'
            })
            .addCase(signup.rejected, (state, action) => {
                state.status = 'failed'
                state.error = action.payload || action.error.message
            })
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;