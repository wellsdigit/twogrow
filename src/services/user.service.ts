import { apiClient } from "../lib/api-client";
import type { ApiResponse, Paginated } from "../types/api";
import type { User } from "../types/domain";

export async function fetchCurrentUser() {
  return apiClient<ApiResponse<User>>("/me");
}

export async function fetchUsers(page = 1) {
  return apiClient<ApiResponse<Paginated<User>>>("/users", {
    method: "GET",
    nextTags: ["users"],
    cache: "no-store",
  });
}
