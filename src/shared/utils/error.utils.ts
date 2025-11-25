import type { AppError } from "../types";

/**
 * Type guard to check if error is an Error instance
 */
export function isError(error: unknown): error is Error {
  return error instanceof Error;
}

/**
 * Type guard to check if error is an AppError
 */
export function isAppError(error: unknown): error is AppError {
  return isError(error) && "code" in error;
}

/**
 * Convert unknown error to Error instance
 */
export function toError(error: unknown): Error {
  if (isError(error)) {
    return error;
  }

  if (typeof error === "string") {
    return new Error(error);
  }

  if (error && typeof error === "object" && "message" in error) {
    return new Error(String(error.message));
  }

  return new Error("An unknown error occurred");
}

/**
 * Create an AppError with additional context
 */
export function createAppError(
  message: string,
  options?: {
    code?: string;
    statusCode?: number;
    context?: Record<string, unknown>;
    cause?: Error;
  }
): AppError {
  const error = new Error(message) as AppError;

  if (options?.code) {
    error.code = options.code;
  }
  if (options?.statusCode) {
    error.statusCode = options.statusCode;
  }
  if (options?.context) {
    error.context = options.context;
  }
  if (options?.cause && isError(options.cause)) {
    error.cause = options.cause;
  }

  return error;
}

/**
 * Error message mapper for common error types
 */
export const ErrorMessages = {
  NETWORK: "Network error. Please check your internet connection.",
  TIMEOUT: "Request timed out. Please try again.",
  SERVER: "Server error. Please try again later.",
  NOT_FOUND: "Resource not found.",
  TOO_MANY_REQUESTS: "Too many requests. Please wait a moment.",
  VALIDATION: "Invalid input. Please check your data.",
  UNKNOWN: "An unexpected error occurred. Please try again.",
} as const;

/**
 * Map error to user-friendly message
 */
export function getErrorMessage(error: unknown, defaultMessage?: string): string {
  const err = toError(error);

  if (err.message.includes("timeout")) return ErrorMessages.TIMEOUT;
  if (err.message.includes("Network Error") || err.message.includes("ERR_NETWORK")) {
    return ErrorMessages.NETWORK;
  }
  if (err.message.includes("429")) return ErrorMessages.TOO_MANY_REQUESTS;
  if (err.message.includes("404")) return ErrorMessages.NOT_FOUND;
  if (err.message.includes("500") || err.message.includes("503")) {
    return ErrorMessages.SERVER;
  }

  return err.message || (defaultMessage ?? ErrorMessages.UNKNOWN);
}

/**
 * Safe async error wrapper
 */
export async function tryCatch<T>(
  fn: () => Promise<T>,
  errorHandler?: (error: Error) => void
): Promise<[T | null, Error | null]> {
  try {
    const data = await fn();
    return [data, null];
  } catch (error) {
    const err = toError(error);
    errorHandler?.(err);
    return [null, err];
  }
}
