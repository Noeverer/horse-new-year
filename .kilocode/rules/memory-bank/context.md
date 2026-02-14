# Active Context: WeChat Mini Program Project

## Current State

**Project Status**: WeChat Mini Program development setup complete

The project has been set up for WeChat Mini Program development using the Taro framework. The original Next.js template remains available, and a new Taro-based Mini Program project has been created.

## Recently Completed

- [x] WeChat Mini Program deployment guide created
- [x] Feature design template document created
- [x] Taro project structure set up
- [x] Home page with banner and content list
- [x] User center with login/logout functionality
- [x] API request utility and service layer
- [x] Global styles and common components

## Current Structure

| Directory | Purpose | Status |
|-----------|---------|--------|
| `miniprogram/` | Taro-based WeChat Mini Program | Ready for development |
| `docs/` | Documentation files | Complete |
| `src/` | Original Next.js template | Available |

### Mini Program Structure

```
miniprogram/
|-- config/                  # Taro configuration
|-- src/
|   |-- app.ts               # App entry
|   |-- app.config.ts        # App configuration
|   |-- app.scss             # Global styles
|   |-- pages/
|   |   |-- index/           # Home page
|   |   |-- user/            # User center
|   |-- services/
|   |   |-- request.ts       # HTTP request utility
|   |   |-- api.ts           # API definitions
|-- project.config.json      # WeChat config
|-- package.json             # Dependencies
```

## Current Focus

The Mini Program project is ready for feature development. Next steps:

1. Configure your WeChat AppID in `project.config.json`
2. Install dependencies: `cd miniprogram && npm install`
3. Start development: `npm run dev:weapp`
4. Open in WeChat Developer Tools

## Documentation

| Document | Path | Description |
|----------|------|-------------|
| Deployment Guide | `docs/wechat-miniprogram-deployment.md` | Complete deployment instructions |
| Feature Design | `docs/feature-design-template.md` | Feature requirements template |
| Project README | `miniprogram/README.md` | Quick start guide |

## Development Commands

```bash
# Navigate to miniprogram directory
cd miniprogram

# Install dependencies
npm install

# Development mode
npm run dev:weapp

# Production build
npm run build:weapp

# Type checking
npm run typecheck

# Linting
npm run lint
```

## Pending Improvements

- [ ] Add content detail page
- [ ] Add search functionality
- [ ] Add favorites management
- [ ] Add settings page
- [ ] Implement state management (Zustand)
- [ ] Add subpackages for optimization
- [ ] Connect to backend API

## Session History

| Date | Changes |
|------|---------|
| 2026-02-14 | Created WeChat Mini Program deployment guide |
| 2026-02-14 | Created feature design template |
| 2026-02-14 | Set up Taro project with home page and user center |
| 2026-02-14 | Added API service layer |
