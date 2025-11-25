export * from "./app.constants";

export const API_CONFIG = {
  IMGFLIP_BASE_URL: "https://api.imgflip.com",
  URBAN_DICTIONARY_BASE_URL: "https://api.urbandictionary.com/v0",
  TIMEOUT: 10000,
} as const;

export const STORAGE_KEYS = {
  ACTIVE_VIEW: "meme-explorer:active-view",
  SEARCH_HISTORY: "meme-explorer:search-history",
} as const;

export const LIMITS = {
  MAX_HISTORY_SIZE: 10,
  DEBOUNCE_DELAY: 300,
} as const;
