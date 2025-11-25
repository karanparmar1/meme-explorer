import { useState, useEffect } from "react";
import { LIMITS } from "shared/constants";
import { useDebounce } from "shared/hooks";
import { memeService } from "shared/services/api";
import { type Meme, type AsyncState } from "shared/types";
import { toError } from "shared/utils";

export function useMemeSearch() {
  const [searchTerm, setSearchTerm] = useState("");
  const [state, setState] = useState<AsyncState<Meme[]>>({
    data: null,
    isLoading: false,
    error: null,
  });

  const debouncedSearchTerm = useDebounce(searchTerm, LIMITS.DEBOUNCE_DELAY);

  const loadMemes = async () => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }));
    try {
      const memes = await memeService.getMemes();
      setState({ data: memes, isLoading: false, error: null });
    } catch (error) {
      setState({ data: null, isLoading: false, error: toError(error) });
    }
  };

  const filteredMemes =
    state.data && debouncedSearchTerm
      ? memeService.searchMemes(state.data, debouncedSearchTerm)
      : state.data;

  useEffect(() => {
    void loadMemes();
  }, []);

  const retry = () => {
    void loadMemes();
  };

  return {
    searchTerm,
    memes: filteredMemes,
    isLoading: state.isLoading,
    error: state.error,
    handleSearch: setSearchTerm,
    retry,
  };
}
