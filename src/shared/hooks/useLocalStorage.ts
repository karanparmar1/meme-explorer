import { useState, useEffect } from "react";

const MAX_STORAGE_SIZE = 5 * 1024 * 1024; // 5MB limit per key
const ALLOWED_KEY_PATTERN = /^[a-zA-Z0-9:_-]+$/; // Only allow safe characters

/**
 * Secure localStorage hook with validation and cross-tab sync
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  // Validate key format for security
  if (!ALLOWED_KEY_PATTERN.test(key)) {
    throw new Error(`Invalid localStorage key: "${key}". Only alphanumeric, :, _, - allowed.`);
  }

  // Get initial value from localStorage or use default
  const getStoredValue = (): T => {
    try {
      const item = window.localStorage.getItem(key);
      if (!item) return initialValue;

      const parsed = JSON.parse(item) as T;
      // Validate type matches
      if (typeof parsed !== typeof initialValue) {
        console.warn(
          `Type mismatch for "${key}". Expected ${typeof initialValue}, got ${typeof parsed}`
        );
        return initialValue;
      }
      return parsed;
    } catch (error) {
      console.error(`Error loading localStorage key "${key}":`, error);
      return initialValue;
    }
  };

  const [value, setValue] = useState<T>(getStoredValue);

  const setStoredValue = (newValue: T | ((val: T) => T)) => {
    try {
      const valueToStore = newValue instanceof Function ? newValue(value) : newValue;
      const serialized = JSON.stringify(valueToStore);

      // Check size limit
      if (serialized.length > MAX_STORAGE_SIZE) {
        console.error(`localStorage key "${key}" exceeds ${MAX_STORAGE_SIZE.toString()} bytes`);
        return;
      }

      setValue(valueToStore);
      window.localStorage.setItem(key, serialized);
    } catch (error) {
      if (error instanceof Error && error.name === "QuotaExceededError") {
        console.error(`localStorage quota exceeded for key "${key}"`);
      } else {
        console.error(`Error saving localStorage key "${key}":`, error);
      }
    }
  };

  // Cross-tab synchronization
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === key && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue) as T;
          if (typeof parsed === typeof initialValue) {
            setValue(parsed);
          }
        } catch (error) {
          console.error("Error parsing storage event:", error);
        }
      }
    };

    window.addEventListener("storage", handleStorageChange);
    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, [key, initialValue]);

  return [value, setStoredValue] as const;
}
