// Application branding
export const APP_NAME = "Meme Explorer";
export const APP_TAGLINE = "Discover • Search • Learn";
export const APP_DESCRIPTION =
  "Discover trending memes and explore internet slang with our intuitive search tools. Powered by Imgflip and Urban Dictionary APIs.";

// Brand identity
export const BRAND_EMOJI = "🎭";

// Author information
export const AUTHOR_NAME = "Karan Parmar";
export const AUTHOR_GITHUB = "https://github.com/karanparmar1";
export const GITHUB_REPO = "https://github.com/karanparmar1/meme-explorer";

// Navigation tabs
export const TAB_HOME = {
  id: "welcome" as const,
  label: "Home",
  emoji: "🏠",
  description: "Start here",
};

export const TAB_MEME_SEARCH = {
  id: "meme-search" as const,
  label: "Meme Search",
  emoji: "🎭",
  description: "Find memes",
};

export const TAB_SLANG_DICTIONARY = {
  id: "slang-dictionary" as const,
  label: "Slang Dictionary",
  emoji: "📚",
  description: "Learn slang",
};

export const NAVIGATION_TABS = [TAB_HOME, TAB_MEME_SEARCH, TAB_SLANG_DICTIONARY];

// Feature descriptions
export const FEATURE_MEME_SEARCH = {
  id: "meme-search",
  emoji: "🎭",
  title: "Meme Search",
  description:
    "Browse hundreds of viral templates. Drake? Check. Distracted Boyfriend? Yup. Find your perfect reaction!",
  gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
};

export const FEATURE_SLANG_DICTIONARY = {
  id: "slang-dictionary",
  emoji: "📚",
  title: "Slang Dictionary",
  description: "Bussin' or cap? Decode any slang instantly and stay fluent in internet speak!",
  gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
};

export const FEATURES = [FEATURE_MEME_SEARCH, FEATURE_SLANG_DICTIONARY];

// Footer content - simplified
export const FOOTER_LINKS = [
  {
    emoji: "🖼️",
    label: "Imgflip",
    url: "https://imgflip.com",
  },
  {
    emoji: "📖",
    label: "Urban Dictionary",
    url: "https://www.urbandictionary.com",
  },
];

// Welcome page
export const WELCOME_TITLE = "Welcome to";
export const WELCOME_SUBTITLE =
  "Your internet culture HQ 🔥 Hunt viral memes, decode Gen Z slang, and level up your meme game!";
export const WELCOME_FEATURES_TITLE = "Pick Your Adventure";
export const WELCOME_CTA_GET_STARTED = "Get Started";
export const WELCOME_IMAGE_ALT = "Meme Explorer Hero";

// Welcome page info items
export const WELCOME_INFO_ITEMS = [
  {
    emoji: "⚡",
    title: "Lightning Fast",
    description: "Instant results, zero wait time",
  },
  {
    emoji: "🎯",
    title: "Always On Point",
    description: "Find exactly what you vibe with",
  },
  {
    emoji: "🔥",
    title: "Stay Fresh",
    description: "Latest trends, updated daily",
  },
];

// Copyright
export const COPYRIGHT_TEXT = "All rights reserved.";
export const MADE_WITH_TEXT = "Made with";
export const MADE_WITH_EMOJI = "❤️";
export const FOOTER_TAGLINE = "Memes made easy, slang decoded.";

// Social links
export const SOCIAL_GITHUB = {
  emoji: "🐙",
  text: "GitHub",
  url: GITHUB_REPO,
  ariaLabel: "View source on GitHub",
};
