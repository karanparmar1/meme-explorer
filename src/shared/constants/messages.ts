export const LOADING_MESSAGES = {
  MEMES: [
    "Summoning the meme lords... 🧙‍♂️",
    "Loading dank content... 😎",
    "Fetching the spiciest memes... 🌶️",
    "Preparing your daily dose of humor... 😂",
  ],
  SLANG: [
    "Consulting the Urban Dictionary... 📖",
    "Decoding internet slang... 🔍",
    "Loading fresh definitions... ✨",
    "Translating Gen Z speak... 🗣️",
  ],
} as const;

export const EMPTY_MESSAGES = {
  MEMES: [
    "No memes found. Try a different search! 🤔",
    "Looks like this meme is too rare... 🦄",
    "The meme gods couldn't find what you're looking for 😅",
  ],
  SLANG: [
    "No definitions found. This might be too new! 🆕",
    "Even Urban Dictionary doesn't know this one... 🤷",
    "Try another term! This one's a mystery 🔮",
  ],
} as const;
