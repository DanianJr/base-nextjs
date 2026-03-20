import type { AxiosRequestConfig } from "axios";
import axiosInstance from "./axios";

/**
 * Unified API utility for performing HTTP requests.
 * Can be used in both client-side components and server-side logic (Actions/Utilities).
 */
export const api = {
  get: <T>(url: string, config?: AxiosRequestConfig) =>
    axiosInstance.get<T>(url, config),

  post: <T>(url: string, data?: unknown, config?: AxiosRequestConfig) =>
    axiosInstance.post<T>(url, data, config),

  put: <T>(url: string, data?: unknown, config?: AxiosRequestConfig) =>
    axiosInstance.put<T>(url, data, config),

  delete: <T>(url: string, config?: AxiosRequestConfig) =>
    axiosInstance.delete<T>(url, config),

  instance: axiosInstance,
};
