import { type Meme, type ImgflipApiResponse, isImgflipSuccess } from "shared/types";
import { createAppError } from "shared/utils";
import { ApiClient } from "./client";

/**
 * Service for fetching and searching memes from Imgflip API
 */
class MemeService {
  private client: ApiClient;

  constructor() {
    this.client = new ApiClient("https://api.imgflip.com");
  }

  /**
   * Fetch all available memes from Imgflip
   */
  async getMemes(): Promise<Meme[]> {
    try {
      const response = await this.client.get<ImgflipApiResponse>("/get_memes");

      if (!isImgflipSuccess(response)) {
        throw createAppError("Failed to fetch memes from Imgflip API", {
          code: "IMGFLIP_API_ERROR",
          context: { response },
        });
      }

      return response.data.memes;
    } catch (error) {
      if (error instanceof Error) {
        throw error;
      }
      throw createAppError("Failed to fetch memes", { code: "UNKNOWN_ERROR" });
    }
  }

  /**
   * Search memes by name (client-side filtering)
   * @param memes - Array of memes to search through
   * @param query - Search query string
   * @returns Filtered array of memes
   */
  searchMemes(memes: Meme[], query: string): Meme[] {
    if (!query.trim()) return memes;

    const searchTerm = query.toLowerCase();
    return memes.filter((meme) => meme.name.toLowerCase().includes(searchTerm));
  }
}

export const memeService = new MemeService();
