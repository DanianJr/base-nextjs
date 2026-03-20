"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/lib/axios";
import { API_ENDPOINTS } from "@/constants/api-endpoints";
import { refreshToken } from "../refresh";

/**
 * Client-side hook using React Query to fetch the current user profile.
 * Caches and manages the data with automatic refetching.
 */
export function useMeClient() {
  return useQuery({
    queryKey: ["auth", "me"],
    queryFn: async () => {
      const { data } = await axiosInstance.get(API_ENDPOINTS.AUTH.ME);
      return data;
    },
    staleTime: Infinity,
  });
}

/**
 * Client-side mutation to refresh the token manually or as part of a flow.
 */
export function useRefreshMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (token: string) => {
      const data = await refreshToken(token);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["auth", "me"] });
    },
  });
}
