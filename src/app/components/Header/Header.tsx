import { APP_NAME, APP_TAGLINE, BRAND_EMOJI, NAVIGATION_TABS } from "shared/constants";
import { useAppContext } from "shared/contexts/AppContext";
import "./Header.scss";

export function Header() {
  const { activeView, setActiveView } = useAppContext();

  return (
    <header className="header">
      <div className="header__container">
        <div className="header__brand">
          <div className="header__logo">
            <span className="header__logo-emoji">{BRAND_EMOJI}</span>
            <div className="header__logo-text">
              <h1 className="header__title">{APP_NAME}</h1>
              <p className="header__subtitle">{APP_TAGLINE}</p>
            </div>
          </div>
        </div>

        <nav className="header__nav" role="navigation" aria-label="Main navigation">
          {NAVIGATION_TABS.map((tab) => (
            <button
              key={tab.id}
              className={`header__tab ${activeView === tab.id ? "header__tab--active" : ""}`}
              onClick={() => {
                setActiveView(tab.id);
              }}
              aria-label={`${tab.label} - ${tab.description}`}
              aria-current={activeView === tab.id ? "page" : undefined}
            >
              <span className="header__tab-emoji">{tab.emoji}</span>
              <span className="header__tab-content">
                <span className="header__tab-label">{tab.label}</span>
                <span className="header__tab-description">{tab.description}</span>
              </span>
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
