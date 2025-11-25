import { Fragment } from "react";
import {
  APP_NAME,
  AUTHOR_NAME,
  AUTHOR_GITHUB,
  BRAND_EMOJI,
  COPYRIGHT_TEXT,
  FOOTER_TAGLINE,
  FOOTER_LINKS,
  SOCIAL_GITHUB,
} from "shared/constants";
import "./Footer.scss";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__main">
          <div className="footer__brand">
            <div className="footer__brand-header">
              <span className="footer__brand-emoji">{BRAND_EMOJI}</span>
              <h3 className="footer__brand-name">{APP_NAME}</h3>
            </div>
            <p className="footer__tagline">{FOOTER_TAGLINE}</p>
          </div>

          <div className="footer__links">
            <span className="footer__links-label">Powered by</span>
            {FOOTER_LINKS.map((link, index) => (
              <Fragment key={index}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__link"
                >
                  <span className="footer__link-emoji">{link.emoji}</span>
                  {link.label}
                </a>
                {index < FOOTER_LINKS.length - 1 && <span className="footer__separator">•</span>}
              </Fragment>
            ))}
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">
            © {currentYear} {APP_NAME}. {COPYRIGHT_TEXT}
          </p>
          <div className="footer__credits">
            <span>
              Made by{" "}
              <a
                href={AUTHOR_GITHUB}
                target="_blank"
                rel="noopener noreferrer"
                className="footer__author"
              >
                {AUTHOR_NAME}
              </a>
            </span>
            <span className="footer__separator">•</span>
            <a
              href={SOCIAL_GITHUB.url}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__social-link"
              aria-label={SOCIAL_GITHUB.ariaLabel}
            >
              <span className="footer__social-emoji">{SOCIAL_GITHUB.emoji}</span>
              {SOCIAL_GITHUB.text}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
