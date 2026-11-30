import { RootState } from "@/app/store";
import { createSlice } from "@reduxjs/toolkit";
import Cookies from "js-cookie";
import { jwtDecode } from "jwt-decode";

type TAuthType = {
  user: null | { email: string, role: string },
  token: null | string;
}

const initialState: TAuthType = {
  user: null,
  token: null,
}

const authSlice = createSlice({
  name: "auth",
  initialState: initialState,
  reducers: {
    setUser: (state, action) => {
      const { user, token, refreshToken } = action.payload;
      state.user = user;
      state.token = token;
      if (!token) return;

      const secure =
        typeof window !== "undefined" && window.location.protocol === "https:";
      const expiryOf = (value: string) => {
        try {
          const { exp } = jwtDecode<{ exp?: number }>(value);
          return exp ? new Date(exp * 1000) : undefined;
        } catch {
          return undefined;
        }
      };

      // set cookie for middleware access
      Cookies.set("accessToken", token, {
        sameSite: "strict",
        secure,
        expires: expiryOf(token),
      });
      if (refreshToken) {
        Cookies.set("refreshToken", refreshToken, {
          sameSite: "strict",
          secure,
          expires: expiryOf(refreshToken),
        });
      }
    },
    logOut: (state) => {
      state.user = null;
      state.token = null;
      // Remove token for cookies
      Cookies.remove("accessToken");
      Cookies.remove("refreshToken");
    }
  }
})

export const { setUser, logOut } = authSlice.actions;
export default authSlice.reducer;

export const selectUser = (state: RootState) => state.auth.user;
export const selectToken = (state: RootState) => state.auth.token;