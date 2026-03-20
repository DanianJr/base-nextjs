"use server";

import { cookies } from "next/headers";

/**
 * Set a cookie on the server side.
 */
export async function set(
  name: string,
  value: string,
  options?: Record<string, unknown>
) {
  const cookieStore = await cookies();
  cookieStore.set(name, value, {
    path: "/",
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    ...options,
  });
}

/**
 * Get a cookie on the server side.
 */
export async function get(name: string) {
  const cookieStore = await cookies();
  return cookieStore.get(name)?.value;
}

/**
 * Remove a cookie from the server side.
 */
export async function remove(name: string) {
  const cookieStore = await cookies();
  cookieStore.delete(name);
}

/**
 * Check if a cookie exists on the server side.
 */
export async function has(name: string) {
  const cookieStore = await cookies();
  return cookieStore.has(name);
}
