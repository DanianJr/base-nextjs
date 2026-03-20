import axios, {
  type AxiosError,
  type AxiosInstance,
  type InternalAxiosRequestConfig,
} from "axios";
import { ACCESS_TOKEN_NAME, REFRESH_TOKEN_NAME } from "@/constants/auth";
import { HTTP_STATUS } from "@/constants";
import { tokenCookies } from "@/helpers/token";
import { refreshToken } from "@/services/refresh";

const axiosInstance: AxiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Request Interceptor
axiosInstance.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    const token = await tokenCookies.get(ACCESS_TOKEN_NAME);

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor
axiosInstance.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean;
    };

    if (
      error.response?.status === HTTP_STATUS.UNAUTHORIZED &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true;

      try {
        const refreshTokenValue = await tokenCookies.get(REFRESH_TOKEN_NAME);

        if (!refreshTokenValue) {
          throw new Error("No refresh token available");
        }

        // Attempt to refresh the token using the service
        const data = await refreshToken(refreshTokenValue);

        const { access_token } = data;

        // Save new token using the utility
        await tokenCookies.set(ACCESS_TOKEN_NAME, access_token);

        // Retry the original request
        originalRequest.headers.Authorization = `Bearer ${access_token}`;
        return axiosInstance(originalRequest);
      } catch (refreshError) {
        console.error("Token refresh failed:", refreshError);
        // Optional: clear tokens on failure
        // await tokenCookies.remove(ACCESS_TOKEN_NAME);
        // await tokenCookies.remove(REFRESH_TOKEN_NAME);
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
export { tokenCookies };
