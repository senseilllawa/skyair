import type {
  AuthResponce,
  LoginCredential,
  RegisterCredential,
} from "@/features/auth/types";
import type { User } from "@/shared/types/user.type";
import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithReauth } from "@/shared/lib/baseQueryWithReauth";

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["Me"],
  endpoints: (build) => ({
    login: build.mutation<AuthResponce, LoginCredential>({
      query: (credentials) => ({
        url: "/authentication/login",
        method: "POST",
        body: credentials,
      }),
      invalidatesTags: ["Me"],
    }),
    register: build.mutation<AuthResponce, RegisterCredential>({
      query: (credentials) => ({
        url: "/authentication/register",
        method: "POST",
        body: credentials,
      }),
      invalidatesTags: ["Me"],
    }),
    me: build.query<User, void>({
      query: () => "/authentication/me",
      providesTags: ["Me"],
    }),
    logout: build.mutation<void, void>({
      query: () => ({
        url: "/authentication/logout",
        method: "POST",
      }),
      invalidatesTags: ["Me"],
    }),
    refresh: build.mutation<void, void>({
      query: () => ({
        url: "/authentication/refresh",
        method: "POST",
      }),
    }),
  }),
});

export const {
  useLoginMutation,
  useMeQuery,
  useRegisterMutation,
  useLogoutMutation,
  useRefreshMutation,
} = authApi;
