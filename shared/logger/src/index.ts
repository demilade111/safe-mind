export type Level = "info" | "warn" | "error";

export type Logger = {
  info: (message: string, ...meta: unknown[]) => void;
  warn: (message: string, ...meta: unknown[]) => void;
  error: (message: string, ...meta: unknown[]) => void;
};

function useJson(): boolean {
  return process.env.LOG_FORMAT === "json" || process.env.NODE_ENV === "production";
}

function serialise(meta: unknown[]): Record<string, unknown> {
  const fields: Record<string, unknown> = {};
  const extra: unknown[] = [];
  for (const item of meta) {
    if (item instanceof Error) {
      fields.error = item.message;
      fields.stack = item.stack;
    } else if (item && typeof item === "object" && !Array.isArray(item)) {
      Object.assign(fields, item);
    } else if (item !== undefined) {
      extra.push(item);
    }
  }
  if (extra.length) fields.meta = extra;
  return fields;
}

export function formatEntry(service: string, level: Level, message: string, meta: unknown[], json: boolean): string {
  const fields = serialise(meta);
  if (json) {
    return JSON.stringify({ time: new Date().toISOString(), level, service, message, ...fields });
  }
  const suffix = Object.keys(fields).length
    ? " " + Object.entries(fields)
        .filter(([key]) => key !== "stack")
        .map(([key, value]) => `${key}=${typeof value === "string" ? value : JSON.stringify(value)}`)
        .join(" ")
    : "";
  const stack = typeof fields.stack === "string" && level === "error" ? `\n${fields.stack}` : "";
  return `[${service}] ${message}${suffix}${stack}`;
}

export function createLogger(service: string): Logger {
  const write = (level: Level) => (message: string, ...meta: unknown[]) => {
    const line = formatEntry(service, level, message, meta, useJson());
    if (level === "error") console.error(line);
    else if (level === "warn") console.warn(line);
    else console.log(line);
  };
  return { info: write("info"), warn: write("warn"), error: write("error") };
}
