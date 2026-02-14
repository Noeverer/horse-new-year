# WeChat Mini Program Project | WeChat Mini Program Project

A WeChat Mini Program built with Taro framework.

## Tech Stack | Tech Stack

- **Framework**: Taro 3.x
- **Language**: TypeScript
- **UI Library**: React 18
- **Styling**: Sass
- **Platform**: WeChat Mini Program

## Project Structure | Project Structure

```
miniprogram/
|-- config/                  # Configuration files
|   |-- index.ts             # Main config
|   |-- dev.ts               # Development config
|   |-- prod.ts              # Production config
|
|-- src/                     # Source code
|   |-- app.ts               # App entry
|   |-- app.config.ts        # App config
|   |-- app.scss             # Global styles
|   |
|   |-- pages/               # Pages
|   |   |-- index/           # Home page
|   |   |-- user/            # User page
|   |
|   |-- services/            # API services
|   |   |-- request.ts       # Request utility
|   |   |-- api.ts           # API definitions
|   |
|   |-- components/          # Components (add as needed)
|   |-- store/               # State management (add as needed)
|   |-- utils/               # Utilities (add as needed)
|
|-- project.config.json      # WeChat Mini Program config
|-- tsconfig.json            # TypeScript config
|-- package.json             # Dependencies
```

## Quick Start | Quick Start

### 1. Install Dependencies | Install Dependencies

```bash
cd miniprogram
npm install
# or
yarn install
# or
pnpm install
```

### 2. Configure AppID | Configure AppID

Edit `project.config.json` and replace the `appid`:

```json
{
  "appid": "your-app-id-here"
}
```

### 3. Start Development | Start Development

```bash
# Development mode - WeChat Mini Program
npm run dev:weapp
```

### 4. Open in WeChat Developer Tools | Open in WeChat Developer Tools

1. Open WeChat Developer Tools
2. Import project
3. Select the `dist` directory
4. Preview and debug

## Build & Deploy | Build & Deploy

### Build for Production | Build for Production

```bash
npm run build:weapp
```

### Upload to WeChat | Upload to WeChat

1. Open WeChat Developer Tools
2. Import the `dist` directory
3. Click "Upload" button
4. Fill in version and notes
5. Submit for review in WeChat backend

## Available Scripts | Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev:weapp` | Development mode for WeChat |
| `npm run build:weapp` | Production build for WeChat |
| `npm run dev:h5` | Development mode for H5 |
| `npm run build:h5` | Production build for H5 |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript check |

## Features | Features

### Implemented | Implemented

- [x] Project structure
- [x] Home page with banner and content list
- [x] User center with login/logout
- [x] API request utility
- [x] Global styles

### To Be Implemented | To Be Implemented

- [ ] Content detail page
- [ ] Search page
- [ ] Favorites page
- [ ] Settings page
- [ ] State management (Zustand/Redux)
- [ ] Subpackages for optimization

## API Configuration | API Configuration

Edit `src/services/request.ts` and update the `BASE_URL`:

```typescript
const BASE_URL = 'https://your-api-domain.com'
```

**Important**: Add your API domain to WeChat Mini Program's server domain whitelist in the WeChat backend.

## Documentation | Documentation

- [Deployment Guide](../docs/wechat-miniprogram-deployment.md)
- [Feature Design Template](../docs/feature-design-template.md)
- [Taro Documentation](https://taro-docs.jd.com/)
- [WeChat Mini Program Documentation](https://developers.weixin.qq.com/miniprogram/dev/framework/)

## License | License

MIT