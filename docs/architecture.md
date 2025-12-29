# 🏗️ Meme Explorer — Architecture Documentation

**Last Updated:** December 2025  
**Status:** Phase 1 — Frontend Foundation  
**Current Branch Strategy:** Feature branches → `dev` → `main`

---

## 📋 Table of Contents

1. [Overview](#overview)
2. [Current Architecture](#current-architecture)
3. [Technology Stack](#technology-stack)
4. [Project Structure](#project-structure)
5. [Future Architecture](#future-architecture)
6. [Design Decisions](#design-decisions)

---

## Overview

**Meme Explorer** is a React-based web application for searching and exploring memes with integrated slang dictionary functionality. The project follows a **phased migration approach**, starting as a simple React app and gradually evolving into a full-stack monorepo with backend services.

### Project Goals

- ✅ Deliver a production-ready frontend experience
- ✅ Maintain code quality through automated CI/CD
- ✅ Enable future backend integration without major refactoring
- ✅ Follow enterprise-grade best practices incrementally

---

## Current Architecture

### Phase 1: Frontend-Only Application (Current)

```
┌─────────────────────────────────────────┐
│          User's Browser                 │
│  ┌───────────────────────────────────┐  │
│  │   React Application (TypeScript)  │  │
│  │                                   │  │
│  │  • Meme Search Feature            │  │
│  │  • Slang Dictionary Feature       │  │
│  │  • Shared Components & Utils      │  │
│  └─────────────┬─────────────────────┘  │
└────────────────┼────────────────────────┘
                 │ HTTP Requests
                 ▼
        ┌─────────────────┐
        │  External APIs  │
        │  (Third-party)  │
        └─────────────────┘
```

### Key Characteristics

- **Single-page application (SPA)** built with Create React App
- **TypeScript** for type safety
- **SCSS modules** for styling
- **Feature-based folder structure** for scalability
- **Direct API calls** to external meme/slang services
- **Static hosting** (Vercel)

---

## Technology Stack

### Frontend

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.x | UI framework |
| TypeScript | 5.x | Type safety |
| SCSS | - | Styling with variables and mixins |
| React Router | 6.x | Client-side routing |

### Development Tools

| Tool | Purpose |
|------|---------|
| ESLint | Code linting (to be added) |
| Prettier | Code formatting (to be added) |
| GitHub Actions | CI/CD pipelines (to be added) |

### Deployment

| Service | Purpose |
|---------|---------|
| Vercel | Frontend hosting (staging + production) |
| GitHub | Source control & CI/CD |

---

## Project Structure

```
src/
├── index.tsx                 # Application entry point
├── index.css                 # Global styles
├── react-app-env.d.ts        # CRA type declarations
│
├── app/                      # Application shell
│   ├── App.tsx               # Root component
│   ├── App.scss              # App-level styles
│   └── components/           # App-level components
│       ├── Header/           # Navigation header
│       └── Footer/           # Page footer
│
├── assets/                   # Static assets (images, fonts)
│
├── features/                 # Feature modules (domain-based)
│   ├── meme-search/          # Meme search functionality
│   │   ├── MemeSearch.tsx
│   │   ├── MemeSearch.scss
│   │   ├── useMemeSearch.ts  # Custom hook
│   │   └── components/       # Feature-specific components
│   │
│   ├── slang-dictionary/     # Slang dictionary functionality
│   │   ├── SlangDictionary.tsx
│   │   ├── SlangDictionary.scss
│   │   └── useSlangSearch.ts
│   │
│   └── welcome/              # Welcome/landing page
│       ├── Welcome.tsx
│       └── Welcome.scss
│
└── shared/                   # Shared utilities & components
    ├── components/           # Reusable UI components
    │   ├── Card/
    │   ├── ErrorMessage/
    │   ├── Loader/
    │   └── Modal/
    │
    ├── constants/            # Application constants
    ├── contexts/             # React contexts
    ├── hooks/                # Custom hooks
    ├── services/             # API services
    │   └── api/
    ├── styles/               # Shared SCSS variables & mixins
    ├── types/                # TypeScript type definitions
    └── utils/                # Utility functions
```

### Structure Rationale

- **Feature-based organization**: Each feature is self-contained with its components, hooks, and styles
- **Shared module**: Common utilities, components, and types live in `shared/`
- **Separation of concerns**: Clear boundaries between features, shared code, and app shell

---

## Future Architecture

### Phase 2: Monorepo Structure (When Backend is Needed)

```
meme-explorer/
├── apps/
│   ├── web/                  # React frontend (current src/)
│   └── api/                  # NestJS backend (future)
│
├── packages/
│   ├── ui/                   # Shared component library
│   ├── types/                # Shared TypeScript types
│   └── config/               # Shared ESLint/TS/Prettier configs
│
├── infra/                    # Infrastructure configs
│   └── docker/
│
├── .github/workflows/        # CI/CD pipelines
├── turbo.json                # Turborepo configuration
└── package.json              # Root workspace config
```

### Phase 3: Full-Stack Architecture (Future)

```
┌─────────────────────────────────────────┐
│          User's Browser                 │
│  ┌───────────────────────────────────┐  │
│  │   React Application (apps/web)    │  │
│  └─────────────┬─────────────────────┘  │
└────────────────┼────────────────────────┘
                 │ HTTP/REST
                 ▼
┌─────────────────────────────────────────┐
│        NestJS API (apps/api)            │
│  ┌───────────────────────────────────┐  │
│  │  • RESTful endpoints              │  │
│  │  • Request validation             │  │
│  │  • Rate limiting                  │  │
│  │  • Caching layer                  │  │
│  └─────────────┬─────────────────────┘  │
└────────────────┼────────────────────────┘
                 │
                 ▼
        ┌─────────────────┐
        │  External APIs  │
        │  + Database     │
        └─────────────────┘
```

---

## Design Decisions

### 1. Phased Migration Approach

**Decision:** Start with simple React app, evolve to monorepo only when needed.

**Rationale:**
- Avoids premature optimization
- Faster time to production
- Lower initial complexity
- Natural evolution based on actual needs

### 2. Feature-Based Folder Structure

**Decision:** Organize code by feature/domain rather than technical layer.

**Rationale:**
- Better scalability as features grow
- Easier to find related code
- Clear ownership boundaries
- Simpler future extraction to separate packages

### 3. TypeScript Strict Mode

**Decision:** Enable TypeScript strict mode for all code.

**Rationale:**
- Catches more bugs at compile time
- Better IDE support and autocomplete
- Easier refactoring
- Industry standard for production apps

### 4. SCSS with Variables and Mixins

**Decision:** Use SCSS instead of CSS-in-JS.

**Rationale:**
- Familiar syntax for most developers
- Excellent tooling support
- Good performance (no runtime overhead)
- Shared variables and mixins for consistency

---

## Related Documentation

- [Branching Strategy](./branching.md)
- [Deployment Guide](./deployment.md)
- [Migration Roadmap](./migration-roadmap.md)
