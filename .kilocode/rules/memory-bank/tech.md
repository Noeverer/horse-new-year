# Technical Context: WeChat Mini Program Project

## Technology Stack

| Technology | Version | Purpose |
| ---------- | ------- | ------- |
| Taro | 3.6.x | Cross-platform Mini Program framework |
| React | 18.x | UI library |
| TypeScript | 5.x | Type-safe JavaScript |
| Sass | 1.x | CSS preprocessor |
| WeChat Mini Program | - | Target platform |

## Development Environment

### Prerequisites

- Node.js 16+ installed
- WeChat Developer Tools installed
- WeChat Mini Program account (with AppID)

### Commands

```bash
# Navigate to miniprogram directory
cd miniprogram

# Install dependencies
npm install

# Development mode - WeChat Mini Program
npm run dev:weapp

# Production build
npm run build:weapp

# Type checking
npm run typecheck

# Linting
npm run lint
```

## Project Configuration

### Taro Config (`config/index.ts`)

- Framework: React
- Compiler: Webpack 5
- Design width: 750px (standard for Mini Programs)
- CSS: Sass with pxtransform

### TypeScript Config (`tsconfig.json`)

- Target: ES2017
- Module: ESNext
- Strict mode enabled
- JSX: react-jsx

### WeChat Mini Program Config (`project.config.json`)

- AppID: Needs to be configured by user
- Output directory: `dist/`
- ES6 transformation: disabled (handled by Taro)

## Key Dependencies

### Production Dependencies

```json
{
  "@tarojs/components": "^3.6.0",
  "@tarojs/taro": "^3.6.0",
  "@tarojs/runtime": "^3.6.0",
  "@tarojs/react": "^3.6.0",
  "react": "^18.2.0",
  "react-dom": "^18.2.0"
}
```

### Dev Dependencies

```json
{
  "@tarojs/cli": "^3.6.0",
  "typescript": "^5.2.0",
  "sass": "^1.69.0",
  "eslint": "^8.50.0",
  "eslint-config-taro": "^3.6.0"
}
```

## File Structure

```
miniprogram/
|-- config/                  # Taro configuration
|   |-- index.ts             # Main config
|   |-- dev.ts               # Development config
|   |-- prod.ts              # Production config
|
|-- src/                     # Source code
|   |-- app.ts               # App entry
|   |-- app.config.ts        # App config (pages, tabBar, etc.)
|   |-- app.scss             # Global styles
|   |
|   |-- pages/               # Pages
|   |   |-- index/           # Home page
|   |   |   |-- index.tsx
|   |   |   |-- index.config.ts
|   |   |   |-- index.scss
|   |   |
|   |   |-- user/            # User center
|   |
|   |-- components/           # Reusable components
|   |-- services/            # API services
|   |   |-- request.ts       # HTTP request utility
|   |   |-- api.ts           # API definitions
|   |
|   |-- store/               # State management (add when needed)
|   |-- utils/               # Utilities (add when needed)
|
|-- project.config.json      # WeChat Mini Program config
|-- tsconfig.json            # TypeScript config
|-- package.json             # Dependencies
```

## Technical Constraints

### Platform Limitations

- Main package size: < 2MB
- Total package size: < 20MB (with subpackages)
- No DOM manipulation (not a browser environment)
- Limited JavaScript APIs (subset of web standards)

### Browser Support (H5)

- Modern browsers (ES2017+)
- No IE11 support

## Performance Considerations

### Mini Program Optimization

- Use subpackages for large apps
- Minimize `setData` calls
- Use lazy loading for images
- Avoid long lists without virtualization
- Preload critical resources

### Code Splitting

- Taro supports automatic code splitting
- Use dynamic imports for large components
- Configure subpackages in `app.config.ts`

## Deployment

### Build Output

- Output directory: `dist/`
- Platform-specific builds: `dist/weapp/`, `dist/h5/`, etc.

### Environment Variables

- Configure in `config/dev.ts` and `config/prod.ts`
- Access via `process.env.VARIABLE_NAME`

### WeChat Platform Requirements

- HTTPS required for all API requests
- Domain whitelist must be configured in WeChat backend
- User authorization required for sensitive APIs

## API Integration

### Request Utility

Located at `src/services/request.ts`:

- Base URL configuration
- Token management
- Request/response interceptors
- Error handling

### API Definitions

Located at `src/services/api.ts`:

- User APIs (login, profile)
- Content APIs (list, detail, like, favorite)
- Comment APIs
- Search APIs

## Resources

- [Taro Documentation](https://taro-docs.jd.com/)
- [WeChat Mini Program Documentation](https://developers.weixin.qq.com/miniprogram/dev/framework/)
- [WeChat Mini Program Design Guidelines](https://developers.weixin.qq.com/miniprogram/design/)
