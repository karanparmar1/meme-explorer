import { useRef, useState } from "react";
import { downloadMedia, getFileExtension } from "shared/utils";
import type { Meme } from "shared/types";
import "./MemeContent.scss";

export interface MemeContentProps {
  /** The meme data to display */
  meme: Meme;
}

export function MemeContent({ meme }: MemeContentProps) {
  const shareButtonRef = useRef<HTMLButtonElement>(null);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied">("idle");

  const handleDownload = async () => {
    try {
      const extension = getFileExtension(meme.url);
      const filename = `${meme.name}.${extension}`;
      await downloadMedia(meme.url, filename);
    } catch (error) {
      console.error("Download failed:", error);
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(meme.url);
      setCopyStatus("copied");
      setTimeout(() => {
        setCopyStatus("idle");
      }, 2000);
    } catch (error) {
      console.error("Failed to copy:", error);
    }
  };

  return (
    <div className="meme-content">
      <div className="meme-content__image-wrapper">
        <img src={meme.url} alt={meme.name} className="meme-content__image" loading="eager" />
      </div>

      <div className="meme-content__info">
        <h2 id="meme-modal-title" className="meme-content__title">
          {meme.name}
        </h2>

        <div className="meme-content__details">
          <span className="meme-content__detail">
            <span className="meme-content__detail-label">Dimensions:</span>
            <span className="meme-content__detail-value">
              {meme.width} × {meme.height}
            </span>
          </span>
          <span className="meme-content__detail">
            <span className="meme-content__detail-label">Text Boxes:</span>
            <span className="meme-content__detail-value">{meme.boxCount}</span>
          </span>
        </div>

        <div className="meme-content__actions">
          <button
            className="meme-content__download-btn"
            onClick={() => {
              void handleDownload();
            }}
            type="button"
          >
            <span className="meme-content__btn-icon emoji">⬇️</span>
            Download
          </button>
          <button
            className="meme-content__share-btn"
            ref={shareButtonRef}
            onClick={() => {
              void handleCopyLink();
            }}
            type="button"
          >
            {copyStatus === "copied" ? "✓ Copied!" : "🔗 Copy Link"}
          </button>
        </div>
      </div>
    </div>
  );
}
