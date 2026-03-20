import { cache } from "react";
import axiosInstance from "@/lib/axios";
import { API_ENDPOINTS } from "@/constants/api-endpoints";
import { refreshToken } from "../refresh";

/**
 * Server-side API call to get current user info.
 * This is cached per-request using React's `cache` function.
 */
export const getMeServer = cache(async () => {
  try {
    const response = await axiosInstance.get(API_ENDPOINTS.AUTH.ME);
    return response.data;
  } catch (error) {
    console.error("Error fetching user on server:", error);
    return null;
  }
});

/**
 * Server-side API call to refresh token.
 * Uses shared refresh utility to avoid circular dependencies.
 */
export const refreshTokenServer = async (token: string) => {
  return refreshToken(token);
};
