// Meme types
export interface Meme {
  id: string;
  name: string;
  url: string;
  width: number;
  height: number;
  boxCount: number;
}

// Urban Dictionary types
export interface UrbanDefinition {
  word: string;
  definition: string;
  example: string;
  thumbsUp: number;
  thumbsDown: number;
  author: string;
}

export interface SlangSearchResult {
  definitions: UrbanDefinition[];
  found: boolean;
  message: string | null;
}

// Async state for managing loading, data, and error states
export interface AsyncState<T> {
  data: T | null;
  isLoading: boolean;
  error: Error | null;
}

// Error handling types
export interface AppError extends Error {
  code?: string;
  statusCode?: number;
  context?: Record<string, unknown>;
}

// Component common props
export interface BaseComponentProps {
  className?: string;
}

// Re-export API types
export * from "./api.types";
