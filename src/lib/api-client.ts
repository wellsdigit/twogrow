import { env } from "./env";
import { log } from "./logger";

export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

type ApiClientOptions = {
  method?: HttpMethod;
  body?: unknown;
  headers?: Record<string, string>;
  cache?: RequestCache;
  nextTags?: string[];
};

const baseUrl = env.NEXT_PUBLIC_API_BASE_URL ?? "";

export async function apiClient<T>(
  path: string,
  options: ApiClientOptions = {},
): Promise<T> {
  const {
    method = "GET",
    body,
    headers = {},
    cache = "no-store",
    nextTags,
  } = options;

  const response = await fetch(`${baseUrl}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
    body: body ? JSON.stringify(body) : undefined,
    cache,
    next: nextTags ? { tags: nextTags } : undefined,
  });

  if (!response.ok) {
    log("error", "api", `${method} ${path} failed`, {
      status: response.status,
    });
    const errorText = await response.text().catch(() => "Unknown error");
    throw new Error(errorText);
  }

  try {
    return (await response.json()) as T;
  } catch (error) {
    log("error", "api", `${method} ${path} returned non-JSON`, error);
    throw error;
  }
}
