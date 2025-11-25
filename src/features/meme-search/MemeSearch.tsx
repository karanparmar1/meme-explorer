import { useState } from "react";
import {
  Card,
  CardImage,
  CardContent,
  CardTitle,
  CardMeta,
  CardMetaItem,
  ErrorMessage,
  Loader,
  Modal,
} from "shared/components";
import { LOADING_MESSAGES, EMPTY_MESSAGES } from "shared/constants/messages";
import { formatDimension } from "shared/utils";
import { MemeContent } from "./components/MemeContent";
import { useMemeSearch } from "./useMemeSearch";
import type { Meme } from "shared/types";
import "./MemeSearch.scss";

const getRandomMessage = (messages: readonly string[]) => {
  return messages[Math.floor(Math.random() * messages.length)];
};

export function MemeSearch() {
  const { searchTerm, memes, isLoading, error, handleSearch, retry } = useMemeSearch();
  const [selectedMeme, setSelectedMeme] = useState<Meme | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleMemeClick = (meme: Meme) => {
    setSelectedMeme(meme);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => {
      setSelectedMeme(null);
    }, 300); // Clear after animation
  };

  if (error) {
    return <ErrorMessage title="Failed to Load Memes" message={error.message} onRetry={retry} />;
  }

  if (isLoading) {
    return <Loader message={getRandomMessage(LOADING_MESSAGES.MEMES)} size="large" />;
  }

  const showEmpty = !memes || memes.length === 0;

  return (
    <div className="meme-search fade-in">
      <div className="meme-search__header">
        <h2 className="meme-search__title">
          <span className="emoji">🎭</span> Meme Search
        </h2>
        <p className="meme-search__description">
          Search through hundreds of popular meme templates
        </p>
      </div>

      <div className="meme-search__search-bar">
        <input
          type="text"
          className="meme-search__input"
          placeholder="Search memes... (e.g., Drake, Distracted Boyfriend)"
          value={searchTerm}
          onChange={(e) => {
            handleSearch(e.target.value);
          }}
          aria-label="Search memes"
        />
        {searchTerm && (
          <button
            className="meme-search__clear"
            onClick={() => {
              handleSearch("");
            }}
            aria-label="Clear search"
          >
            ✕
          </button>
        )}
      </div>

      {showEmpty && (
        <div className="meme-search__empty">
          <p className="meme-search__empty-text">{getRandomMessage(EMPTY_MESSAGES.MEMES)}</p>
        </div>
      )}

      {memes && memes.length > 0 && (
        <>
          <div className="meme-search__results-count">
            Found <strong>{memes.length}</strong> meme{memes.length !== 1 ? "s" : ""}
          </div>

          <div className="meme-search__grid">
            {memes.map((meme) => (
              <Card
                key={meme.id}
                variant="interactive"
                onClick={() => {
                  handleMemeClick(meme);
                }}
                aria-label={`View ${meme.name}`}
              >
                <CardImage src={meme.url} alt={meme.name} />
                <CardContent>
                  <CardTitle>{meme.name}</CardTitle>
                  <CardMeta>
                    <CardMetaItem variant="subtle">
                      {formatDimension(meme.width, meme.height)}
                    </CardMetaItem>
                  </CardMeta>
                </CardContent>
              </Card>
            ))}
          </div>
        </>
      )}

      <Modal isOpen={isModalOpen} onClose={handleCloseModal} ariaLabelledBy="meme-modal-title">
        {selectedMeme && <MemeContent meme={selectedMeme} />}
      </Modal>
    </div>
  );
}
