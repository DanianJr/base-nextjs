import { cookies } from "next/headers";
import Cookies from "js-cookie";
import { IS_SERVER } from "@/constants";

export const tokenCookies = {
  get: async (name: string) => {
    if (IS_SERVER) {
      const cookieStore = await cookies();
      return cookieStore.get(name)?.value;
    }
    return Cookies.get(name);
  },
  set: async (
    name: string,
    value: string,
    options?: Record<string, unknown>
  ) => {
    const defaultOptions = {
      path: "/",
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax" as const,
      ...options,
    };

    if (IS_SERVER) {
      const cookieStore = await cookies();
      cookieStore.set(name, value, {
        httpOnly: true,
        ...defaultOptions,
      });
    } else {
      Cookies.set(name, value, defaultOptions);
    }
  },
  remove: async (name: string) => {
    if (IS_SERVER) {
      const cookieStore = await cookies();
      cookieStore.delete(name);
    } else {
      Cookies.remove(name);
    }
  },
  has: async (name: string) => {
    if (IS_SERVER) {
      const cookieStore = await cookies();
      return cookieStore.has(name);
    }
    return !!Cookies.get(name);
  },
};
