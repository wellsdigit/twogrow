import { apiClient } from "../lib/api-client";
import type { Session } from "../types/domain";
import type { ApiResponse } from "../types/api";

export async function signIn(email: string, password: string) {
  return apiClient<ApiResponse<Session>>("/signin", {
    method: "POST",
    body: { email, password },
  });
}

export async function signOut() {
  return apiClient<ApiResponse<{ success: boolean }>>("/auth/signout", {
    method: "POST",
  });
}
