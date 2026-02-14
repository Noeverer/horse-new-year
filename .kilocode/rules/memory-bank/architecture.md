# System Patterns: WeChat Mini Program Project

## Architecture Overview

```
miniprogram/
|-- config/                  # Taro configuration
|-- src/
|   |-- app.ts               # App entry
|   |-- app.config.ts        # App configuration
|   |-- app.scss             # Global styles
|   |-- pages/               # Pages
|   |-- components/          # Reusable components
|   |-- services/            # API services
|   |-- store/               # State management (add when needed)
|   |-- utils/               # Utilities (add when needed)
```

## Key Design Patterns

### 1. Taro Page Pattern

Each page follows a consistent structure:

```
pages/
|-- [pageName]/
|   |-- index.tsx        # Page component
|   |-- index.config.ts  # Page configuration
|   |-- index.scss       # Page styles
```

Example page component:

```tsx
// pages/index/index.tsx
import { View, Text } from '@tarojs/components'
import { useDidShow, usePullDownRefresh } from '@tarojs/taro'
import { useState } from 'react'
import './index.scss'

export default function Index() {
  const [data, setData] = useState([])

  useDidShow(() => {
    // Load data when page shows
  })

  usePullDownRefresh(() => {
    // Handle pull-down refresh
  })

  return (
    <View className='index-page'>
      {/* Page content */}
    </View>
  )
}
```

### 2. Service Layer Pattern

API calls are centralized in the services layer:

```tsx
// services/request.ts - HTTP request utility
export const request = async <T>(config: RequestConfig): Promise<T> => {
  // Request/response interceptors
  // Token management
  // Error handling
}

// services/api.ts - API definitions
export const getContentList = (params) => get('/api/content/list', params)
export const getUserInfo = () => get('/api/user/info')
```

### 3. Component Organization Pattern

```
components/
|-- ui/                # Basic UI components (Button, Card, etc.)
|-- layout/            # Layout components (Header, Footer)
|-- business/          # Business components (ContentCard, UserAvatar)
```

### 4. State Management Pattern

For simple needs:
- `useState` for local component state
- `useContext` for shared state

For complex needs (add when necessary):
- Zustand for client state
- React Query for server state

### 5. Configuration Pattern

App-level configuration in `app.config.ts`:

```ts
export default defineAppConfig({
  pages: [
    'pages/index/index',
    'pages/user/index'
  ],
  window: {
    navigationBarTitleText: 'My Mini Program'
  },
  tabBar: {
    list: [
      { pagePath: 'pages/index/index', text: 'Home' },
      { pagePath: 'pages/user/index', text: 'User' }
    ]
  }
})
```

Page-level configuration in `index.config.ts`:

```ts
export default definePageConfig({
  navigationBarTitleText: 'Home',
  enablePullDownRefresh: true
})
```

## Styling Conventions

### Sass Usage

- Use Sass variables for theming
- Nest selectors for component scoping
- Use mixins for common patterns

### Common Patterns

```scss
// Component styles
.page-container {
  min-height: 100vh;
  background-color: #f5f5f5;
  
  .header {
    padding: 30px;
    background-color: #fff;
  }
  
  .content {
    margin-top: 20px;
  }
}

// Utility classes
.flex-center {
  display: flex;
  align-items: center;
  justify-content: center;
}
```

## File Naming Conventions

- Components: PascalCase (`Button.tsx`, `Header.tsx`)
- Pages: lowercase (`index.tsx`, `user.tsx`)
- Services: camelCase (`request.ts`, `api.ts`)
- Directories: lowercase (`components/`, `services/`)

## Navigation Patterns

### Navigate to new page

```tsx
Taro.navigateTo({
  url: '/pages/detail/index?id=123'
})
```

### Switch tab

```tsx
Taro.switchTab({
  url: '/pages/index/index'
})
```

### Go back

```tsx
Taro.navigateBack({
  delta: 1
})
```

## Data Flow

```
User Action -> Component -> Service -> API -> Backend
                |
                v
              State Update -> UI Re-render
```

## Error Handling

```tsx
try {
  const data = await getContentList({ page: 1, pageSize: 10 })
  setList(data)
} catch (error) {
  Taro.showToast({
    title: 'Failed to load',
    icon: 'none'
  })
}
```

## Performance Best Practices

1. **Minimize setData calls** - Batch state updates
2. **Use subpackages** - Split large apps
3. **Lazy load images** - Use `lazy-load` attribute
4. **Avoid deep nesting** - Keep component tree shallow
5. **Use virtual lists** - For long content lists
