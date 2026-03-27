import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import instance from "../api/axiosConfig";
import { getCookie, setCookie, deleteCookie } from "../utils/cookie";
import { jwtDecode } from "jwt-decode";

/* =========================
   ASYNC ACTIONS
========================= */

// 🟢 LOGIN
export const login = createAsyncThunk(
  "auth/login",
  async (form, { rejectWithValue }) => {
    try {
      const res = await instance.post("/login", form);

      const token = res.data.token;

      // lưu cookie
      setCookie("token", token, 1);

      const user = jwtDecode(token);

      return user;
    } catch (err) {
      return rejectWithValue(err.response?.data || { message: "Login failed" });
    }
  }
);

// 🟢 REGISTER
export const register = createAsyncThunk(
  "auth/register",
  async (form, { rejectWithValue }) => {
    try {
      const res = await instance.post("/register", form);
      return res.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data || { message: "Register failed" }
      );
    }
  }
);

// 🟡 LOAD USER FROM COOKIE (QUAN TRỌNG)
export const loadUserFromCookie = createAsyncThunk(
  "auth/loadUser",
  async (_, { rejectWithValue }) => {
    try {
      const token = getCookie("token");

      if (!token) return null;

      const user = jwtDecode(token);

      return user;
    } catch (err) {
      console.log(err)
      return rejectWithValue(null);
    }
  }
);

/* =========================
   SLICE
========================= */

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    isAuthenticated: false,
    isLoading: true, // 🔥 quan trọng
    error: null,
  },
  reducers: {
    // 🔴 LOGOUT
    logout: (state) => {
      deleteCookie("token");
      state.user = null;
      state.isAuthenticated = false;
    },
  },
  extraReducers: (builder) => {
    builder

      /* ===== LOGIN ===== */
      .addCase(login.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(login.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload?.message;
      })

      /* ===== REGISTER ===== */
      .addCase(register.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(register.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(register.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload?.message;
      })

      /* ===== LOAD USER ===== */
      .addCase(loadUserFromCookie.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(loadUserFromCookie.fulfilled, (state, action) => {
        state.isLoading = false;

        if (action.payload) {
          state.user = action.payload;
          state.isAuthenticated = true;
        } else {
          state.user = null;
          state.isAuthenticated = false;
        }
      })
      .addCase(loadUserFromCookie.rejected, (state) => {
        state.isLoading = false;
        state.user = null;
        state.isAuthenticated = false;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;