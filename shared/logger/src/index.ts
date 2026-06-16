export type Logger = {
  info: (message: string, ...meta: unknown[]) => void;
  warn: (message: string, ...meta: unknown[]) => void;
  error: (message: string, ...meta: unknown[]) => void;
};

function formatMessage(service: string, message: string): string {
  return `[${service}] ${message}`;
}

export function createLogger(service: string): Logger {
  return {
    info: (message, ...meta) => console.log(formatMessage(service, message), ...meta),
    warn: (message, ...meta) => console.warn(formatMessage(service, message), ...meta),
    error: (message, ...meta) => console.error(formatMessage(service, message), ...meta),
  };
}
