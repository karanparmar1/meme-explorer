import { Suspense, lazy } from "react";
import { Loader } from "shared/components/Loader/Loader";
import { AppProvider, useAppContext } from "shared/contexts/AppContext";
import { Footer } from "./components/Footer/Footer";
import { Header } from "./components/Header/Header";
import "./App.scss";

// Lazy load feature components
const Welcome = lazy(() =>
  import("features/welcome/Welcome").then((m) => ({ default: m.Welcome }))
);
const MemeSearch = lazy(() =>
  import("features/meme-search/MemeSearch").then((m) => ({ default: m.MemeSearch }))
);
const SlangDictionary = lazy(() =>
  import("features/slang-dictionary/SlangDictionary").then((m) => ({ default: m.SlangDictionary }))
);

function AppContent() {
  const { activeView } = useAppContext();

  const renderView = () => {
    switch (activeView) {
      case "welcome":
        return <Welcome />;
      case "meme-search":
        return <MemeSearch />;
      case "slang-dictionary":
        return <SlangDictionary />;
      default:
        return <Welcome />;
    }
  };

  return (
    <div className="app">
      <Header />
      <main className="app__content">
        <Suspense fallback={<Loader message="Loading..." size="large" />}>{renderView()}</Suspense>
      </main>
      <Footer />
    </div>
  );
}

export function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
