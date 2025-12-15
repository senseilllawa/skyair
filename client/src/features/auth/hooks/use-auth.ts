import {
  useLoginMutation,
  useLogoutMutation,
  useMeQuery,
  useRegisterMutation,
} from "@/features/auth/auth.api";
import { clearUser, setUser } from "@/features/auth/auth.slice";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useAppSelector } from "../../../shared/hooks/hooks";
import type {
  LoginCredential,
  RegisterCredential,
} from "../types";

export const useAuth = () => {
  const dispatch = useDispatch();
  const user = useAppSelector((state) => state.auth.value);

  const [loginMutation, { isLoading, error }] = useLoginMutation();
  const [registerMutation] = useRegisterMutation();
  const [logoutMutation] = useLogoutMutation();

  const { data: meData, isSuccess } = useMeQuery(undefined, { skip: !!user });

  useEffect(() => {
    if (isSuccess && meData) {
      dispatch(setUser(meData));
    }
  }, [isSuccess, meData, dispatch]);

  const login = async (credentials: LoginCredential) => {
    try {
      await loginMutation(credentials).unwrap();
    } catch (error: any) {
      dispatch(clearUser());
      const errorMessage = error?.data?.message || "Login failed";
      throw new Error(errorMessage);
    }
  };

  const signUp = async (credentials: RegisterCredential) => {
    try {
      await registerMutation(credentials).unwrap();
    } catch (error: any) {
      dispatch(clearUser());
      const errorMessage = error?.data?.message || "Register failed";
      throw new Error(errorMessage);
    }
  };

  const logout = async () => {
    await logoutMutation().unwrap();
    dispatch(clearUser());
  };

  return {
    user,
    login,
    logout,
    signUp,
    isLoading,
    error,
  };
};
