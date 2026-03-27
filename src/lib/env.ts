type Env = {
  NEXT_PUBLIC_API_BASE_URL?: string;
  LOG_LEVEL?: "debug" | "info" | "warn" | "error";
};

const rawEnv: Env = {
  NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL,
  LOG_LEVEL: process.env.LOG_LEVEL as Env["LOG_LEVEL"],
};

export const env = {
  ...rawEnv,
};

export function requireEnv(key: keyof Env) {
  const value = rawEnv[key];
  if (!value) {
    throw new Error(`Missing environment variable: ${key}`);
  }
  return value;
}
