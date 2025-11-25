import {
  APP_NAME,
  WELCOME_TITLE,
  WELCOME_SUBTITLE,
  WELCOME_FEATURES_TITLE,
  WELCOME_IMAGE_ALT,
  WELCOME_INFO_ITEMS,
  FEATURES,
} from "shared/constants";
import heroImage from "../../assets/ai-image.jpg";
import { useAppContext } from "../../shared/contexts/AppContext";
import "./Welcome.scss";

export function Welcome() {
  const { setActiveView } = useAppContext();

  return (
    <div className="welcome">
      <div className="welcome__hero">
        <div className="welcome__hero-content">
          <h1 className="welcome__title">
            {WELCOME_TITLE} <span className="welcome__highlight">{APP_NAME}</span>
          </h1>
          <p className="welcome__subtitle">{WELCOME_SUBTITLE}</p>
        </div>
        <div className="welcome__hero-image">
          <img src={heroImage} alt={WELCOME_IMAGE_ALT} />
        </div>
      </div>

      <div className="welcome__features">
        <h2 className="welcome__features-title">{WELCOME_FEATURES_TITLE}</h2>
        <div className="welcome__features-grid">
          {FEATURES.map((feature) => (
            <div
              key={feature.id}
              className="welcome__card"
              style={{ "--card-gradient": feature.gradient } as React.CSSProperties}
            >
              <div className="welcome__card-header">
                <div className="welcome__card-emoji">{feature.emoji}</div>
                <h3 className="welcome__card-title">{feature.title}</h3>
              </div>
              <p className="welcome__card-description">{feature.description}</p>
              <button
                className="welcome__card-button"
                onClick={() => {
                  setActiveView(feature.id as "meme-search" | "slang-dictionary");
                }}
              >
                Let's Go!
                <span className="welcome__card-button-arrow">→</span>
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="welcome__footer">
        <div className="welcome__footer-content">
          {WELCOME_INFO_ITEMS.map((item, index) => (
            <div key={index} className="welcome__info-item">
              <span className="welcome__info-icon">{item.emoji}</span>
              <div className="welcome__info-text">
                <strong>{item.title}</strong>
                <span>{item.description}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
