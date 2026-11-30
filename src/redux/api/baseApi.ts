import { RootState } from "@/app/store";
import {
  BaseQueryFn,
  createApi,
  FetchArgs,
  fetchBaseQuery,
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";
import Cookies from "js-cookie";
import { logOut, setUser } from "../features/authSlice";

const baseQuery = fetchBaseQuery({
  baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL,
  credentials: "include",
  prepareHeaders: (headers) => {
    const accessToken = Cookies.get("accessToken");

    // If user have a token set it in the state
    if (accessToken) {
      headers.set("authorization", `Bearer ${accessToken}`);
    }
    return headers;
  },
});

const noReauthUrls = [
  "/auth/login",
  "/auth/send-otp",
  "/auth/verify-otp",
  "/auth/reset-forgotten-password",
  "/auth/change-password",
];

const getRequestUrl = (args: string | FetchArgs) =>
  typeof args === "string" ? args : args.url;

const forceLogout = (api: { dispatch: (action: unknown) => unknown }) => {
  api.dispatch(logOut());
  if (typeof window !== "undefined" && window.location.pathname !== "/login") {
    window.location.href = "/login";
  }
};

const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions);

  if (
    result?.error?.status === 401 &&
    !noReauthUrls.includes(getRequestUrl(args))
  ) {
    const refreshToken = Cookies.get("refreshToken");
    let newToken: string | undefined;

    if (refreshToken) {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/get-access-token/${encodeURIComponent(refreshToken)}`,
          { method: "GET" },
        ).then((res) => res.json());
        newToken = res?.data?.accessToken;
      } catch {
        newToken = undefined;
      }
    }

    if (newToken) {
      const user = (api.getState() as RootState).auth.user;
      api.dispatch(setUser({ user, token: newToken }));
      result = await baseQuery(args, api, extraOptions);
    } else {
      forceLogout(api);
    }
  }
  return result;
};

export const baseApi = createApi({
  reducerPath: "baseApi",
  baseQuery: baseQueryWithReauth,
  tagTypes: [
    "user",
    "banner",
    "profile",
    "payment",
    "settings",
    "category",
    "firstResponderDiscounts",
  ],
  endpoints: () => ({}),
});
