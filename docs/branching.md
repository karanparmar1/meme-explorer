# 🌿 Meme Explorer — Branching Strategy

**Last Updated:** December 2025  
**Status:** Active

---

## 📋 Table of Contents

1. [Overview](#overview)
2. [Branch Types](#branch-types)
3. [Branch Naming Convention](#branch-naming-convention)
4. [Workflow](#workflow)
5. [Pull Request Process](#pull-request-process)
6. [Branch Protection Rules](#branch-protection-rules)
7. [Release Process](#release-process)

---

## Overview

This project follows a **trunk-based development** approach with two long-lived branches:

| Branch | Purpose | Deployment Target |
|--------|---------|-------------------|
| `main` | Production-ready code | Production |
| `dev` | Integration branch | Staging |

All development happens on **feature branches** created from `dev`.

---

## Branch Types

### Long-Lived Branches

#### `main` (Protected)
- Contains production-ready code only
- Deployed automatically to production
- **Never commit directly** — only merge from `dev`
- Requires passing CI checks before merge

#### `dev` (Protected)
- Integration branch for all features
- Deployed automatically to staging
- **Never commit directly** — only merge from feature branches
- All PRs must pass CI checks

### Short-Lived Branches

Created from `dev`, merged back to `dev`, then deleted.

| Prefix | Purpose | Example |
|--------|---------|---------|
| `feat/` | New features | `feat/add-meme-favorites` |
| `fix/` | Bug fixes | `fix/search-input-validation` |
| `refactor/` | Code refactoring | `refactor/extract-api-client` |
| `docs/` | Documentation | `docs/add-architecture-docs` |
| `chore/` | Maintenance tasks | `chore/update-dependencies` |
| `ci/` | CI/CD changes | `ci/add-lint-workflow` |
| `test/` | Test additions | `test/add-unit-tests` |
| `deploy/` | Deployment configs | `deploy/add-vercel-config` |

---

## Branch Naming Convention

### Format

```
<type>/<short-description>
```

### Rules

1. **Lowercase only** — No uppercase letters
2. **Hyphens for spaces** — Use `-` not `_` or spaces
3. **Short and descriptive** — Max 50 characters
4. **Present tense** — Describe what the branch does

### Examples

✅ **Good:**
```
feat/add-user-authentication
fix/resolve-memory-leak
docs/update-readme
ci/add-eslint-check
refactor/migrate-to-turborepo
```

❌ **Bad:**
```
feature/Add_User_Authentication    # Wrong prefix, uppercase, underscores
bugfix                              # Too vague
john/working-on-stuff               # Personal prefix not allowed
feat/add-new-feature-for-the-meme-search-page-with-filters  # Too long
```

---

## Workflow

### Starting New Work

```bash
# 1. Ensure you're on dev and up to date
git checkout dev
git pull origin dev

# 2. Create your feature branch
git checkout -b feat/your-feature-name

# 3. Make your changes, commit often
git add .
git commit -m "feat: add initial component structure"

# 4. Push to remote
git push -u origin feat/your-feature-name

# 5. Create Pull Request targeting 'dev'
```

### Keeping Your Branch Updated

```bash
# If dev has moved ahead, rebase your branch
git checkout dev
git pull origin dev
git checkout feat/your-feature-name
git rebase dev

# Resolve any conflicts, then force push
git push --force-with-lease
```

### After PR is Merged

```bash
# Clean up your local branch
git checkout dev
git pull origin dev
git branch -d feat/your-feature-name
```

---

## Pull Request Process

### Before Creating PR

- [ ] All commits follow [Conventional Commits](https://www.conventionalcommits.org/)
- [ ] Code compiles without errors
- [ ] Linting passes (when configured)
- [ ] Tests pass (when configured)
- [ ] Self-reviewed the diff

### PR Title Format

Follow Conventional Commits:

```
<type>(<scope>): <description>
```

Examples:
- `feat(search): add filter by category`
- `fix(api): handle network timeout errors`
- `docs(readme): add setup instructions`
- `ci(github): add lint workflow`

### PR Description Template

```markdown
## Summary
Brief description of what this PR does.

## Why
Explain the motivation behind this change.

## What Changed
- List of specific changes
- Another change
- And another

## Testing
How to test these changes:
1. Step one
2. Step two

## Screenshots (if applicable)
Add screenshots for UI changes.

## Risks
Any potential risks or side effects.

## Rollback Plan
How to revert if something goes wrong.

---
**Base Branch:** dev
**Compare Branch:** feat/your-feature-name
```

### Review Requirements

| Branch Target | Required Approvals | CI Must Pass |
|---------------|-------------------|--------------|
| `dev` | 1 (or self for solo dev) | ✅ Yes |
| `main` | 1+ | ✅ Yes |

---

## Branch Protection Rules

### `main` Branch

| Rule | Setting |
|------|---------|
| Require pull request reviews | ✅ Enabled |
| Required approving reviews | 1+ |
| Dismiss stale reviews | ✅ Enabled |
| Require status checks | ✅ Enabled |
| Require branches to be up to date | ✅ Enabled |
| Include administrators | ✅ Enabled |
| Allow force pushes | ❌ Disabled |
| Allow deletions | ❌ Disabled |

### `dev` Branch

| Rule | Setting |
|------|---------|
| Require pull request reviews | ✅ Enabled |
| Required approving reviews | 1 |
| Require status checks | ✅ Enabled |
| Require branches to be up to date | ✅ Enabled |
| Allow force pushes | ❌ Disabled |
| Allow deletions | ❌ Disabled |

> **Note:** Branch protection rules must be configured in GitHub repository settings.

---

## Release Process

### Deploying to Staging

Automatic! When a PR is merged to `dev`:
1. CI runs all checks
2. If passing, auto-deploys to staging
3. Staging URL: `https://meme-explorer-staging.vercel.app` (to be configured)

### Deploying to Production

When ready to release:

```bash
# 1. Ensure dev is stable and tested
git checkout dev
git pull origin dev

# 2. Create PR from dev to main
# Use GitHub UI to create PR: dev → main

# 3. PR Title: "Release: v1.x.x"

# 4. After approval and merge, production deploys automatically
```

### Hotfix Process

For urgent production fixes:

```bash
# 1. Create hotfix branch from main
git checkout main
git pull origin main
git checkout -b fix/critical-bug-name

# 2. Make fix, commit, push
git commit -m "fix: resolve critical bug"
git push -u origin fix/critical-bug-name

# 3. Create PR to main (emergency)
# 4. After merge to main, immediately create PR to dev to sync
```

---

## Related Documentation

- [Architecture](./architecture.md)
- [Deployment Guide](./deployment.md)
- [Migration Roadmap](./migration-roadmap.md)
