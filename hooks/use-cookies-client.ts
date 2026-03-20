"use client";

import Cookies from "js-cookie";
import { useCallback } from "react";

export function useCookiesClient() {
  /**
   * Set a cookie from the client side.
   */
  const set = useCallback(
    (name: string, value: string, options?: Cookies.CookieAttributes) => {
      Cookies.set(name, value, {
        path: "/",
        sameSite: "Lax",
        secure: process.env.NODE_ENV === "production",
        ...options,
      });
    },
    []
  );

  /**
   * Get a cookie from the client side.
   */
  const get = useCallback((name: string) => {
    return Cookies.get(name);
  }, []);

  /**
   * Remove a cookie from the client side.
   */
  const remove = useCallback(
    (name: string, options?: Cookies.CookieAttributes) => {
      Cookies.remove(name, { path: "/", ...options });
    },
    []
  );

  /**
   * Get all cookies from the client side.
   */
  const getAll = useCallback(() => {
    return Cookies.get();
  }, []);

  return {
    set,
    get,
    remove,
    getAll,
  };
}
