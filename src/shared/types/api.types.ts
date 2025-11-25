import type { Meme, UrbanDefinition } from "../types";

// API Response types with proper structure
export interface ImgflipApiResponse {
  success: boolean;
  data: {
    memes: Meme[];
  };
  errorMessage?: string;
}

export interface UrbanDictionaryApiResponse {
  list: UrbanDefinition[];
}

// Type guards for API responses
export function isImgflipSuccess(response: ImgflipApiResponse): response is ImgflipApiResponse {
  return response.success && "data" in response;
}

// Cache entry type
export interface CacheEntry<T> {
  data: T;
  timestamp: number;
}
