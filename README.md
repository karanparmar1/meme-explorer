<div align="center">

# 🎭 Meme Explorer

### _Your Gateway to Internet Culture_ 🚀

[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react)](https://reactjs.org/)
[![Node](https://img.shields.io/badge/Node-22+-green?style=for-the-badge&logo=node.js)](https://nodejs.org/)
[![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)](LICENSE)
[![Security](https://img.shields.io/badge/Snyk-0%20vulnerabilities-success?style=for-the-badge&logo=snyk)](https://snyk.io/)

**Explore memes, discover slang, and dive deep into internet humor!** 🔥

[Features](#-features) • [Quick Start](#-quick-start) • [Tech Stack](#-tech-stack) • [Contributing](#-contributing)

</div>

---

## ✨ Features

<table>
<tr>
<td width="50%">

### 🔍 **Meme Search Engine**

- Browse **100+** popular meme templates
- Real-time search with debouncing
- One-click download functionality
- High-quality images from Imgflip API

</td>
<td width="50%">

### 📖 **Slang Dictionary**

- Urban Dictionary integration
- Search trending internet slang
- Multiple definitions with examples
- Random term discovery feature

</td>
</tr>
<tr>
<td width="50%">

### ⚡ **Performance & Security**

- React 18 with TypeScript 5.7
- Zero security vulnerabilities (Snyk)
- Optimized bundle with code splitting
- KISS principles & clean architecture

</td>
<td width="50%">

### 🎨 **Modern UI/UX**

- Clean, minimal design
- Smooth tab transitions
- Copy & share functionality
- Responsive mobile-first layout

</td>
</tr>
</table>

---

## 🚀 Quick Start

### Prerequisites

- **Node.js 22+** (LTS recommended)
- **Package Manager**: yarn 1.x (recommended) or npm
- Git

### Installation

```bash
# 1️⃣ Clone the repository
git clone https://github.com/karanparmar1/meme-explorer.git
cd meme-explorer

# 2️⃣ Use the correct Node version
nvm use
# or if you don't have Node 22:
nvm install 22

# 3️⃣ Install dependencies
yarn install
# OR
npm install

# 4️⃣ Start the development server
yarn start
# OR
npm start
```

The app will open at `http://localhost:3000` 🎉

---

## 📦 Available Scripts

| Command                                      | Description                  |
| -------------------------------------------- | ---------------------------- |
| `yarn start` / `npm start`                   | 🚀 Start development server  |
| `yarn build` / `npm run build`               | 🏗️ Build for production      |
| `yarn format` / `npm run format`             | 💅 Format code with Prettier |
| `yarn format:check` / `npm run format:check` | ✅ Check code formatting     |

---

## 🏗️ Project Structure

```
meme-explorer/
├── 📁 public/              # Static assets
│   ├── index.html
│   ├── manifest.json
│   └── robots.txt
├── 📁 src/
│   ├── 📁 app/             # Main app component
│   │   ├── App.tsx
│   │   └── components/     # Layout components
│   │       ├── Header/
│   │       └── Footer/
│   ├── 📁 features/        # Feature modules
│   │   ├── welcome/        # Welcome screen
│   │   ├── meme-search/    # Meme browser
│   │   └── slang-dictionary/  # Slang search
│   ├── 📁 shared/          # Shared resources
│   │   ├── components/     # Reusable UI components
│   │   │   ├── Card/
│   │   │   ├── Loader/
│   │   │   ├── Modal/
│   │   │   └── ErrorMessage/
│   │   ├── constants/      # App constants
│   │   ├── contexts/       # React contexts
│   │   ├── hooks/          # Custom hooks
│   │   ├── services/       # API services
│   │   ├── types/          # TypeScript types
│   │   ├── utils/          # Utility functions
│   │   └── styles/         # Global styles
│   └── index.tsx           # Entry point
├── .nvmrc                  # Node version
├── .prettierrc             # Prettier config
├── package.json
├── tsconfig.json
└── README.md
```

---

## 🛠️ Tech Stack

<table>
<tr>
<td align="center" width="96">
<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" width="48" height="48" alt="React" />
<br>React 18
</td>
<td align="center" width="96">
<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" width="48" height="48" alt="TypeScript" />
<br>TypeScript 5
</td>
<td align="center" width="96">
<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sass/sass-original.svg" width="48" height="48" alt="SCSS" />
<br>SCSS
</td>
<td align="center" width="96">
<img src="https://axios-http.com/assets/logo.svg" width="48" height="48" alt="Axios" />
<br>Axios
</td>
<td align="center" width="96">
<img src="https://prettier.io/icon.png" width="48" height="48" alt="Prettier" />
<br>Prettier
</td>
</tr>
</table>

### Core Features

- **React 18.3** - Latest stable with concurrent features
- **TypeScript 5.7** - Strict type safety
- **SCSS Modules** - Scoped styling
- **Axios 1.7** - HTTP client with interceptors
- **Custom Hooks** - useDebounce, useLocalStorage
- **React Context** - State management
- **CSS Transitions** - Smooth animations

---

## 🌐 API Integration

### Imgflip API

- **Base URL**: `https://api.imgflip.com`
- **Endpoint**: `/get_memes`
- **Purpose**: Fetch 100+ popular meme templates
- **Rate Limit**: Public API, no authentication required

### Urban Dictionary API

- **Base URL**: `https://api.urbandictionary.com/v0`
- **Endpoint**: `/define`
- **Purpose**: Search slang definitions and examples
- **Features**: Multiple definitions, thumbs up/down counts

---

## 🔒 Security & Code Quality

This project maintains high standards:

- ✅ **Zero vulnerabilities** - Snyk security scanning
- ✅ **TypeScript strict mode** - Full type safety
- ✅ **XSS protection** - Input sanitization & validation
- ✅ **Secure downloads** - MIME type validation
- ✅ **Clean architecture** - KISS principles applied
- ✅ **Prettier formatting** - Consistent code style

---

## 🤝 Contributing

Contributions are welcome! Here's how:

1. **Fork** the repository
2. **Create** your feature branch
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Commit** your changes
   ```bash
   git commit -m 'Add amazing feature'
   ```
4. **Push** to the branch
   ```bash
   git push origin feature/amazing-feature
   ```
5. **Open** a Pull Request

### ✅ Before Submitting

Please ensure:

- ✅ Code is formatted (`yarn format`)
- ✅ TypeScript compiles without errors
- ✅ Build succeeds (`yarn build`)
- ✅ No new security vulnerabilities

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- [Imgflip API](https://imgflip.com/) - Meme templates
- [Urban Dictionary API](https://www.urbandictionary.com/) - Slang definitions
- React & TypeScript communities

---

<div align="center">

### Made with 💜 by [Karan Parmar](https://github.com/karanparmar1)

⭐ Star this repo if you find it useful!

[Report Bug](https://github.com/karanparmar1/meme-explorer/issues) • [Request Feature](https://github.com/karanparmar1/meme-explorer/issues)

</div>
