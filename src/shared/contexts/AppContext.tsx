import { createContext, useContext, type ReactNode } from "react";
import { useLocalStorage } from "shared/hooks/useLocalStorage";

type ViewType = "welcome" | "meme-search" | "slang-dictionary";

interface AppContextValue {
  activeView: ViewType;
  setActiveView: (view: ViewType) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const ACTIVE_VIEW_KEY = "meme-explorer:active-view";

export function AppProvider({ children }: { children: ReactNode }) {
  const [activeView, setActiveView] = useLocalStorage<ViewType>(ACTIVE_VIEW_KEY, "welcome");

  const value = {
    activeView,
    setActiveView,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used within AppProvider");
  }
  return context;
}
