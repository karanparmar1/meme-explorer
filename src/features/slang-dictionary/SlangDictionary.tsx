import { ErrorMessage } from "shared/components/ErrorMessage/ErrorMessage";
import { Loader } from "shared/components/Loader/Loader";
import { LOADING_MESSAGES, EMPTY_MESSAGES } from "shared/constants/messages";
import { useSlangSearch } from "./useSlangSearch";
import "./SlangDictionary.scss";

const getRandomMessage = (messages: readonly string[]) => {
  return messages[Math.floor(Math.random() * messages.length)];
};

const TRENDING_WORDS = [
  { word: "bussin", emoji: "😋" },
  { word: "no cap", emoji: "🧢" },
  { word: "rizz", emoji: "✨" },
  { word: "slay", emoji: "💅" },
  { word: "bet", emoji: "🤝" },
  { word: "vibe", emoji: "🎵" },
  { word: "mid", emoji: "😐" },
  { word: "simp", emoji: "💔" },
];

export function SlangDictionary() {
  const { searchTerm, result, isLoading, error, handleSearch, loadRandom, retry } =
    useSlangSearch();

  if (error) {
    return (
      <ErrorMessage title="Failed to Load Definitions" message={error.message} onRetry={retry} />
    );
  }

  const hasResults = result && result.found && result.definitions.length > 0;
  const showTrending = !searchTerm && !hasResults && !isLoading;

  return (
    <div className="slang-dictionary fade-in">
      <div className="slang-dictionary__header">
        <h2 className="slang-dictionary__title">
          <span className="emoji">📖</span> Slang Dictionary
        </h2>
        <p className="slang-dictionary__description">
          Decode internet slang like a pro <span className="emoji">🔥</span>
        </p>
      </div>

      <div className="slang-dictionary__search-bar">
        <div className="slang-dictionary__input-wrapper">
          <input
            type="text"
            className="slang-dictionary__input"
            placeholder="Search for a term... (e.g., sus, rizz, cap)"
            value={searchTerm}
            onChange={(e) => {
              handleSearch(e.target.value);
            }}
            aria-label="Search slang term"
          />
          {searchTerm && (
            <button
              className="slang-dictionary__clear"
              onClick={() => {
                handleSearch("");
              }}
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
        </div>
        <button
          className="slang-dictionary__random"
          onClick={loadRandom}
          disabled={isLoading}
          aria-label="Load random definitions"
        >
          <span className="emoji">🎲</span> Surprise Me
        </button>
      </div>

      {showTrending && (
        <div className="slang-dictionary__trending">
          <h3 className="slang-dictionary__trending-title">
            <span className="slang-dictionary__trending-emoji emoji">🔥</span> Trending Now
          </h3>
          <div className="slang-dictionary__trending-grid">
            {TRENDING_WORDS.map((item) => (
              <button
                key={item.word}
                className="trending-chip"
                onClick={() => {
                  handleSearch(item.word);
                }}
              >
                <span className="trending-chip__emoji emoji">{item.emoji}</span>
                <span className="trending-chip__word">{item.word}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {isLoading && <Loader message={getRandomMessage(LOADING_MESSAGES.SLANG)} size="large" />}

      {!isLoading && result && !result.found && (
        <div className="slang-dictionary__empty">
          <p className="slang-dictionary__empty-text">{getRandomMessage(EMPTY_MESSAGES.SLANG)}</p>
        </div>
      )}

      {!isLoading && result && result.found && result.definitions.length > 0 && (
        <div className="slang-dictionary__results">
          <div className="slang-dictionary__results-count">
            Found <strong>{result.definitions.length}</strong> definition
            {result.definitions.length !== 1 ? "s" : ""} <span className="emoji">🎯</span>
          </div>

          <div className="slang-dictionary__list">
            {result.definitions.map((def, index) => (
              <div key={index} className="definition-card">
                <div className="definition-card__header">
                  <h3 className="definition-card__word">{def.word}</h3>
                  <div className="definition-card__votes">
                    <span className="definition-card__vote definition-card__vote--up">
                      <span className="emoji">👍</span> {def.thumbsUp}
                    </span>
                    <span className="definition-card__vote definition-card__vote--down">
                      <span className="emoji">👎</span> {def.thumbsDown}
                    </span>
                  </div>
                </div>

                <p className="definition-card__definition">{def.definition}</p>

                {def.example && (
                  <div className="definition-card__example">
                    <strong>Example:</strong>
                    <p className="definition-card__example-text">{def.example}</p>
                  </div>
                )}

                <div className="definition-card__footer">
                  <span className="definition-card__author">by {def.author}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
