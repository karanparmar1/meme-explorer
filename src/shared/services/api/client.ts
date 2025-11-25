import axios, { type AxiosInstance, type AxiosRequestConfig, type AxiosError } from "axios";

interface ApiClientConfig extends AxiosRequestConfig {
  timeout?: number;
  retries?: number;
}

/**
 * Base API client for making HTTP requests
 * Provides error handling, request/response interceptors, type-safe methods, and retry logic
 */
export class ApiClient {
  private client: AxiosInstance;
  private retries: number;

  constructor(baseURL: string, config?: ApiClientConfig) {
    this.retries = config?.retries ?? 2; // Default 2 retries

    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };

    if (config?.headers) {
      Object.assign(headers, config.headers);
    }

    this.client = axios.create({
      baseURL,
      timeout: config?.timeout ?? 10000,
      headers,
    });

    this.setupInterceptors();
  }

  private setupInterceptors() {
    // Response interceptor for error handling
    this.client.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        console.error("API Error:", {
          url: error.config?.url,
          method: error.config?.method,
          status: error.response?.status,
          message: error.message,
        });

        // Handle different error types
        if (error.code === "ECONNABORTED" || error.message.includes("timeout")) {
          return Promise.reject(new Error("Request timeout - please try again"));
        }

        if (error.code === "ERR_NETWORK" || !error.response) {
          return Promise.reject(new Error("Network Error - please check your connection"));
        }

        // At this point error.response is guaranteed to exist
        const { response } = error;
        const status = response.status;

        if (status === 429) {
          return Promise.reject(new Error("Too many requests - please wait a moment"));
        }
        if (status >= 500) {
          return Promise.reject(new Error("Server error - please try again later"));
        }
        if (status === 404) {
          return Promise.reject(new Error("Resource not found"));
        }

        const responseData = response.data as { message?: string } | undefined;
        const message = responseData?.message ?? error.message;

        return Promise.reject(new Error(message));
      }
    );
  }

  /**
   * Retry helper for failed requests
   */
  private async retryRequest<T>(
    fn: () => Promise<T>,
    retriesLeft: number = this.retries
  ): Promise<T> {
    try {
      return await fn();
    } catch (error) {
      if (retriesLeft === 0) {
        throw error;
      }

      // Only retry on network errors or timeouts, not on client errors (4xx)
      const shouldRetry =
        error instanceof Error &&
        (error.message.includes("Network Error") ||
          error.message.includes("timeout") ||
          error.message.includes("Server error"));

      if (!shouldRetry) {
        throw error;
      }

      // Exponential backoff: wait 1s, then 2s, then 4s
      const delay = Math.pow(2, this.retries - retriesLeft) * 1000;
      await new Promise((resolve) => setTimeout(resolve, delay));

      return this.retryRequest(fn, retriesLeft - 1);
    }
  }

  async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    return this.retryRequest(async () => {
      const response = await this.client.get<T>(url, config);
      return response.data;
    });
  }

  async post<T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> {
    return this.retryRequest(async () => {
      const response = await this.client.post<T>(url, data, config);
      return response.data;
    });
  }

  async put<T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> {
    return this.retryRequest(async () => {
      const response = await this.client.put<T>(url, data, config);
      return response.data;
    });
  }

  async delete<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    return this.retryRequest(async () => {
      const response = await this.client.delete<T>(url, config);
      return response.data;
    });
  }
}
