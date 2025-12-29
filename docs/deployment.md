# 🚀 Meme Explorer — Deployment Guide

**Last Updated:** December 2025  
**Status:** Phase 1 — Frontend Only

---

## 📋 Table of Contents

1. [Overview](#overview)
2. [Environments](#environments)
3. [Deployment Architecture](#deployment-architecture)
4. [Vercel Setup](#vercel-setup)
5. [Environment Variables](#environment-variables)
6. [Deployment Workflows](#deployment-workflows)
7. [Rollback Procedures](#rollback-procedures)
8. [Monitoring](#monitoring)

---

## Overview

This document describes the deployment strategy for Meme Explorer. Currently, we deploy the **frontend only** using Vercel.

### Deployment Philosophy

- **Staging First:** All changes go to staging before production
- **Automated Deploys:** Push to branch triggers deployment
- **Easy Rollbacks:** One-click rollback in Vercel dashboard
- **Preview Deploys:** Every PR gets a preview URL

---

## Environments

| Environment | Branch | URL | Purpose |
|-------------|--------|-----|---------|
| **Production** | `main` | `https://meme-explorer.vercel.app` | Live user-facing |
| **Staging** | `dev` | `https://meme-explorer-staging.vercel.app` | Testing & QA |
| **Preview** | PR branches | Auto-generated | PR review |

### Environment Characteristics

#### Production
- Stable, tested code only
- Performance optimized
- Error tracking enabled
- Analytics enabled

#### Staging
- Latest integrated features
- May have bugs
- Used for QA testing
- Mirrors production config

#### Preview
- Per-PR deployments
- Auto-deleted after PR close
- Isolated testing

---

## Deployment Architecture

### Current: Phase 1 (Frontend Only)

```
┌─────────────────────────────────────────────────────────────┐
│                        GitHub                                │
│  ┌─────────┐    ┌─────────┐    ┌─────────────────────────┐  │
│  │  main   │    │   dev   │    │  feat/* fix/* etc.      │  │
│  └────┬────┘    └────┬────┘    └───────────┬─────────────┘  │
│       │              │                      │                │
└───────┼──────────────┼──────────────────────┼────────────────┘
        │              │                      │
        ▼              ▼                      ▼
┌───────────────────────────────────────────────────────────────┐
│                         Vercel                                 │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐   │
│  │ Production  │  │   Staging   │  │  Preview Deploys    │   │
│  │  (main)     │  │   (dev)     │  │  (per PR)           │   │
│  └─────────────┘  └─────────────┘  └─────────────────────┘   │
└───────────────────────────────────────────────────────────────┘
```

### Future: Phase 3 (Full-Stack)

```
                    GitHub Actions CI/CD
                           │
        ┌──────────────────┼──────────────────┐
        │                  │                  │
        ▼                  ▼                  ▼
   ┌─────────┐       ┌──────────┐      ┌──────────┐
   │ Vercel  │       │  Render  │      │   AWS    │
   │ (web)   │       │  (api)   │      │ (future) │
   └─────────┘       └──────────┘      └──────────┘
```

---

## Vercel Setup

### Initial Setup (One-Time)

1. **Create Vercel Account**
   - Go to [vercel.com](https://vercel.com)
   - Sign up with GitHub

2. **Import Project**
   - Click "Add New Project"
   - Select `meme-explorer` repository
   - Configure:
     - Framework Preset: Create React App
     - Root Directory: `./` (or `apps/web` after monorepo migration)
     - Build Command: `yarn build`
     - Output Directory: `build`

3. **Configure Domains**
   - Production: `meme-explorer.vercel.app` (or custom domain)
   - Staging: Set up as separate project or use branch domains

### Vercel Project Settings

```json
// vercel.json (to be created in future step)
{
  "buildCommand": "yarn build",
  "outputDirectory": "build",
  "framework": "create-react-app",
  "regions": ["iad1"],
  "headers": [
    {
      "source": "/static/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    }
  ]
}
```

---

## Environment Variables

### Required Variables

| Variable | Description | Staging | Production |
|----------|-------------|---------|------------|
| `REACT_APP_API_URL` | API base URL | staging API | production API |
| `REACT_APP_ENV` | Environment name | `staging` | `production` |

### Setting Variables in Vercel

1. Go to Project Settings → Environment Variables
2. Add variables for each environment:
   - Production (main branch)
   - Preview (all other branches)
   - Development (optional, for local)

### Local Development

```bash
# .env.local (git-ignored)
REACT_APP_API_URL=http://localhost:3001
REACT_APP_ENV=development
```

> **⚠️ Security Note:** Never commit `.env` files with real secrets. Use `.env.example` as a template.

---

## Deployment Workflows

### Automatic Deployments

| Trigger | Target Environment |
|---------|-------------------|
| Push to `main` | Production |
| Push to `dev` | Staging |
| Push to PR branch | Preview |

### Manual Deployment

If needed, trigger manual deploy from Vercel dashboard:
1. Go to project → Deployments
2. Click "Redeploy" on any previous deployment
3. Or trigger from GitHub Actions (future)

### Deployment Checklist

Before merging to `dev`:
- [ ] All CI checks pass
- [ ] Code reviewed and approved
- [ ] No console errors in preview deploy
- [ ] Key features manually tested

Before merging to `main`:
- [ ] Staging thoroughly tested
- [ ] No critical bugs in staging
- [ ] Performance acceptable
- [ ] Stakeholder approval (if required)

---

## Rollback Procedures

### Quick Rollback (Vercel Dashboard)

1. Go to Vercel Dashboard → Project → Deployments
2. Find the last working deployment
3. Click the three dots menu → "Promote to Production"
4. Confirm the rollback

### Git Rollback

```bash
# Revert the problematic commit on main
git checkout main
git pull origin main
git revert <commit-hash>
git push origin main

# This triggers a new deployment with the revert
```

### Rollback Decision Tree

```
Is production broken?
├── YES: Can we fix forward quickly (< 15 min)?
│   ├── YES: Create hotfix branch, fast-track PR
│   └── NO: Rollback via Vercel dashboard immediately
└── NO: Is it a significant regression?
    ├── YES: Rollback and investigate
    └── NO: Create fix PR, normal process
```

---

## Monitoring

### Current (Phase 1)

| Tool | Purpose | Status |
|------|---------|--------|
| Vercel Analytics | Page views, performance | To be enabled |
| Browser DevTools | Local debugging | Available |

### Future (Phase 2+)

| Tool | Purpose |
|------|---------|
| Sentry | Error tracking |
| Vercel Analytics | Web vitals, performance |
| Datadog / New Relic | APM (when backend added) |

### Health Checks

Currently frontend-only, no server health checks needed.

Future backend will include:
- `GET /health` — Basic health check
- `GET /health/ready` — Readiness probe
- `GET /health/live` — Liveness probe

---

## Troubleshooting

### Build Failures

```bash
# Check build locally
yarn build

# Common issues:
# - TypeScript errors: yarn tsc --noEmit
# - Missing dependencies: yarn install
# - Environment variables: check .env files
```

### Deployment Stuck

1. Check Vercel deployment logs
2. Cancel and redeploy if hanging
3. Check GitHub Actions status (future)

### Preview Deploy Not Working

1. Verify PR is from same repo (not fork)
2. Check Vercel project settings
3. Verify branch isn't excluded

---

## Related Documentation

- [Architecture](./architecture.md)
- [Branching Strategy](./branching.md)
- [Migration Roadmap](./migration-roadmap.md)
