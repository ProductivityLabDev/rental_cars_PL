import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { User, UserRole } from "@/types";
import { demoUsers } from "@/data/mock";

const STORAGE_KEY = "drivelux_auth";

function loadUser(): User | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as User;
  } catch {
    return null;
  }
}

interface AuthState {
  user: User | null;
}

const initialState: AuthState = {
  user: typeof window !== "undefined" ? loadUser() : null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser(state, action: PayloadAction<User | null>) {
      state.user = action.payload;
      if (action.payload) localStorage.setItem(STORAGE_KEY, JSON.stringify(action.payload));
      else localStorage.removeItem(STORAGE_KEY);
    },
    demoLogin(state, action: PayloadAction<UserRole>) {
      const user = demoUsers.find((u) => u.role === action.payload) ?? demoUsers[0];
      state.user = user;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    },
    logout(state) {
      state.user = null;
      localStorage.removeItem(STORAGE_KEY);
    },
  },
});

export const { setUser, demoLogin, logout } = authSlice.actions;
export default authSlice.reducer;
