import type { HeadersInit } from "next/dist/server/web/spec-extension/adapters/headers";
import { cookies } from "next/headers";

const AUTH_COOKIE_NAME = "session-token";

export function getAuthToken() {
  try {
    return cookies().get(AUTH_COOKIE_NAME)?.value ?? null;
  } catch (error) {
    // cookies() is server-only; return null in client contexts.
    return null;
  }
}

export function withAuth(headers: HeadersInit = {}) {
  const token = getAuthToken();
  if (!token) return headers;
  return { ...headers, Authorization: `Bearer ${token}` } as HeadersInit;
}
