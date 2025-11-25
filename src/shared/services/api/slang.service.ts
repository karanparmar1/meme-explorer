import {
  type SlangSearchResult,
  type UrbanDictionaryApiResponse,
  type CacheEntry,
} from "shared/types";
import { createAppError, getErrorMessage } from "shared/utils";
import { ApiClient } from "./client";

/**
 * Service for fetching slang definitions from Urban Dictionary API
 */
class SlangService {
  private client: ApiClient;
  private requestCache: Map<string, CacheEntry<SlangSearchResult>>;
  private readonly CACHE_DURATION = 5 * 60 * 1000; // 5 minutes
  private readonly MAX_CACHE_SIZE = 50;
  private readonly MAX_TERM_LENGTH = 100;

  constructor() {
    this.client = new ApiClient("https://api.urbandictionary.com/v0", {
      timeout: 15000, // Increased timeout to 15 seconds
    });
    this.requestCache = new Map();
  }

  /**
   * Check if cached data is still valid
   */
  private isCacheValid(timestamp: number): boolean {
    return Date.now() - timestamp < this.CACHE_DURATION;
  }

  /**
   * Validate search term input
   */
  private validateSearchTerm(term: string): string {
    if (!term || typeof term !== "string") {
      throw createAppError("Invalid search term", {
        code: "INVALID_INPUT",
        context: { term },
      });
    }

    const trimmedTerm = term.trim();

    if (trimmedTerm.length === 0) {
      throw createAppError("Search term cannot be empty", {
        code: "EMPTY_TERM",
      });
    }

    if (trimmedTerm.length > this.MAX_TERM_LENGTH) {
      throw createAppError("Search term is too long", {
        code: "TERM_TOO_LONG",
        context: { maxLength: this.MAX_TERM_LENGTH, actualLength: trimmedTerm.length },
      });
    }

    return trimmedTerm;
  }

  /**
   * Clean up old cache entries
   */
  private cleanupCache(): void {
    if (this.requestCache.size > this.MAX_CACHE_SIZE) {
      const firstKeyResult = this.requestCache.keys().next();
      if (!firstKeyResult.done) {
        this.requestCache.delete(firstKeyResult.value);
      }
    }
  }

  /**
   * Get random slang definitions
   */
  async getRandomDefinitions(): Promise<SlangSearchResult> {
    try {
      const response = await this.client.get<UrbanDictionaryApiResponse>("/random");

      // Validate response has list with items
      if (response.list.length === 0) {
        throw createAppError("Invalid response from server", {
          code: "INVALID_RESPONSE",
        });
      }

      return {
        definitions: response.list,
        found: true,
        message: null,
      };
    } catch (error) {
      console.error("Random definitions fetch error:", error);
      throw createAppError(getErrorMessage(error), {
        code: "RANDOM_FETCH_ERROR",
        cause: error instanceof Error ? error : undefined,
      });
    }
  }

  /**
   * Search for a specific slang term with caching and validation
   */
  async searchTerm(term: string): Promise<SlangSearchResult> {
    // Validate input
    const trimmedTerm = this.validateSearchTerm(term);

    // Check cache first
    const cacheKey = trimmedTerm.toLowerCase();
    const cached = this.requestCache.get(cacheKey);

    if (cached && this.isCacheValid(cached.timestamp)) {
      return cached.data;
    }

    try {
      const response = await this.client.get<UrbanDictionaryApiResponse>("/define", {
        params: { term: trimmedTerm },
      });

      const result: SlangSearchResult = {
        definitions: response.list,
        found: response.list.length > 0,
        message: response.list.length === 0 ? `No results found for "${trimmedTerm}"` : null,
      };

      // Cache the result
      this.requestCache.set(cacheKey, {
        data: result,
        timestamp: Date.now(),
      });

      // Clean up old cache entries
      this.cleanupCache();

      return result;
    } catch (error) {
      console.error("Search term fetch error:", error);
      throw createAppError(`Unable to search for "${trimmedTerm}". ${getErrorMessage(error)}`, {
        code: "SEARCH_ERROR",
        cause: error instanceof Error ? error : undefined,
        context: { term: trimmedTerm },
      });
    }
  }

  /**
   * Clear the cache
   */
  clearCache(): void {
    this.requestCache.clear();
  }
}

export const slangService = new SlangService();
