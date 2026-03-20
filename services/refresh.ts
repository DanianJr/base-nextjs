import axios from "axios";
import { API_ENDPOINTS } from "@/constants/api-endpoints";

/**
 * Shared logic to refresh the access token using the base axios instance.
 * Using base axios avoids circular dependencies with the main axiosInstance.
 */
export async function refreshToken(token: string) {
  try {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api"}${API_ENDPOINTS.AUTH.REFRESH}`,
      {
        refresh_token: token,
      }
    );
    return response.data;
  } catch (error) {
    console.error("Refresh token error:", error);
    throw error;
  }
}
