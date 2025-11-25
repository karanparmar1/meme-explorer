import { useState, useEffect } from "react";
import { LIMITS } from "shared/constants";
import { useDebounce } from "shared/hooks";
import { slangService } from "shared/services/api";
import { type SlangSearchResult, type AsyncState } from "shared/types";
import { toError } from "shared/utils";

export function useSlangSearch() {
  const [searchTerm, setSearchTerm] = useState("");
  const [state, setState] = useState<AsyncState<SlangSearchResult>>({
    data: null,
    isLoading: false,
    error: null,
  });
  const [lastSuccessfulTerm, setLastSuccessfulTerm] = useState<string>("");

  const debouncedSearchTerm = useDebounce(searchTerm, LIMITS.DEBOUNCE_DELAY);

  const searchSlang = async (term: string) => {
    if (!term.trim()) {
      setState({ data: null, isLoading: false, error: null });
      return;
    }

    setState((prev) => ({ ...prev, isLoading: true, error: null }));

    try {
      const result = await slangService.searchTerm(term);
      setState({ data: result, isLoading: false, error: null });
      setLastSuccessfulTerm(term);
    } catch (error) {
      console.error("Search error:", error);
      setState({ data: null, isLoading: false, error: toError(error) });
    }
  };

  // Effect to trigger search when debounced term changes
  useEffect(() => {
    const trimmed = debouncedSearchTerm.trim();
    if (trimmed) {
      searchSlang(debouncedSearchTerm).catch((error: unknown) => {
        console.error("Search effect error:", error);
      });
    } else {
      setState({ data: null, isLoading: false, error: null });
    }
  }, [debouncedSearchTerm]);

  const loadRandom = async () => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }));

    try {
      const result = await slangService.getRandomDefinitions();
      setState({ data: result, isLoading: false, error: null });
      setLastSuccessfulTerm("");
    } catch (error) {
      console.error("Random load error:", error);
      setState({ data: null, isLoading: false, error: toError(error) });
    }
  };

  const retry = () => {
    if (debouncedSearchTerm.trim()) {
      searchSlang(debouncedSearchTerm).catch(console.error);
    } else if (lastSuccessfulTerm) {
      searchSlang(lastSuccessfulTerm).catch(console.error);
    } else {
      loadRandom().catch(console.error);
    }
  };

  const clearCache = () => {
    slangService.clearCache();
  };

  return {
    searchTerm,
    result: state.data,
    isLoading: state.isLoading,
    error: state.error,
    handleSearch: setSearchTerm,
    loadRandom,
    retry,
    clearCache,
  };
}
