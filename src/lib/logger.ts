type LogLevel = "debug" | "info" | "warn" | "error";

type Payload = Record<string, unknown> | Error | string | undefined;

const levelPriority: Record<LogLevel, number> = {
  debug: 10,
  info: 20,
  warn: 30,
  error: 40,
};

const configuredLevel: LogLevel = (process.env.LOG_LEVEL as LogLevel) || "info";

export function log(
  level: LogLevel,
  scope: string,
  message: string,
  payload?: Payload,
) {
  if (levelPriority[level] < levelPriority[configuredLevel]) return;
  const timestamp = new Date().toISOString();
  // Keep the output concise and serializable.
  console[level](`[${timestamp}] [${scope}] ${message}`, payload ?? "");
}
