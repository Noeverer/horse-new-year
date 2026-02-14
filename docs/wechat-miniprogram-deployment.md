# WeChat Mini Program Deployment Guide | WeChat Mini Program Deployment Guide

## 1. Preparation Work | Preparation Work

### 1.1 Register WeChat Mini Program Account | Register WeChat Mini Program Account

1. Visit [WeChat Public Platform](https://mp.weixin.qq.com)
2. Click "Register Now" | Click "Register Now"
3. Choose "Mini Program" | Choose "Mini Program"
4. Fill in account information:
   - Email (unregistered on WeChat platform)
   - Password
   - Verification code

5. Complete identity verification:
   - Personal: Need ID card, WeChat payment verification
   - Enterprise: Need business license, administrator ID

6. Get **AppID** (important, needed for development)

### 1.2 Download Development Tools | Download Development Tools

1. Visit [WeChat Developer Tools Download Page](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html)
2. Choose the version for your system:
   - Windows 64-bit
   - macOS Intel
   - macOS Apple Silicon
   - Linux

3. Install and log in with your WeChat account

---

## 2. Development Framework Selection | Development Framework Selection

### 2.1 Framework Comparison | Framework Comparison

| Framework | Technology Stack | Pros | Cons |
|-----------|-----------------|------|------|
| **Native** | WXML/WXSS/JS | Best performance, official support | Cannot cross-platform |
| **Taro** | React/TypeScript | Cross-platform, React ecosystem | Slight performance loss |
| **uni-app** | Vue | Cross-platform, rich plugins | Vue ecosystem |
| **Remax** | React | True React runtime | Smaller community |

### 2.2 Recommended: Taro Framework | Recommended: Taro Framework

**Why choose Taro?**
- Use React syntax (consistent with current project)
- Support TypeScript
- One code, multiple platforms (WeChat, Alipay, H5, etc.)
- Strong community support

---

## 3. Taro Project Setup | Taro Project Setup

### 3.1 Install Taro CLI | Install Taro CLI

```bash
# Install Taro CLI globally
npm install -g @tarojs/cli

# Or use yarn
yarn global add @tarojs/cli

# Or use pnpm
pnpm add -g @tarojs/cli
```

### 3.2 Create Project | Create Project

```bash
# Create new project
taro init my-miniprogram

# Follow prompts to select:
# - Framework: React
# - Language: TypeScript
# - CSS preprocessor: Sass
# - Template: Default template
```

### 3.3 Project Structure | Project Structure

```
my-miniprogram/
|-- config/                  # Configuration files
|   |-- index.js             # Main config
|   |-- dev.js               # Development config
|   |-- prod.js              # Production config
|
|-- src/                     # Source code
|   |-- app.config.ts        # App config (pages, window, etc.)
|   |-- app.ts               # App entry
|   |-- app.scss             # Global styles
|   |-- index.html           # H5 entry
|   |
|   |-- pages/               # Pages
|   |   |-- index/           # Home page
|   |   |   |-- index.tsx
|   |   |   |-- index.config.ts
|   |   |   |-- index.scss
|   |   |
|   |   |-- user/            # User page
|   |       |-- index.tsx
|   |
|   |-- components/          # Components
|   |   |-- Header/
|   |   |-- Footer/
|   |
|   |-- services/            # API services
|   |   |-- api.ts
|   |   |-- request.ts
|   |
|   |-- store/               # State management
|   |   |-- index.ts
|   |
|   |-- utils/               # Utilities
|       |-- util.ts
|
|-- package.json
|-- project.config.json      # WeChat Mini Program config
```

### 3.4 Configure AppID | Configure AppID

Edit `project.config.json`:

```json
{
  "miniprogramRoot": "dist/",
  "projectname": "my-miniprogram",
  "appid": "your-app-id-here",  // Replace with your AppID
  "setting": {
    "es6": true,
    "postcss": true,
    "minified": true
  }
}
```

---

## 4. Development Process | Development Process

### 4.1 Run Development Server | Run Development Server

```bash
# Development mode - WeChat Mini Program
npm run dev:weapp

# Or
taro build --type weapp --watch
```

### 4.2 Open in WeChat Developer Tools | Open in WeChat Developer Tools

1. Open WeChat Developer Tools
2. Import project
3. Select the `dist` directory in your project
4. Preview and debug

### 4.3 Development Tips | Development Tips

```tsx
// Page example: src/pages/index/index.tsx
import { View, Text, Button } from '@tarojs/components'
import { useState } from 'react'
import Taro from '@tarojs/taro'

export default function Index() {
  const [count, setCount] = useState(0)

  const handleClick = () => {
    setCount(count + 1)
    Taro.showToast({
      title: 'Clicked!',
      icon: 'success'
    })
  }

  return (
    <View className='container'>
      <Text>Hello WeChat Mini Program!</Text>
      <Text>Count: {count}</Text>
      <Button onClick={handleClick}>Click me</Button>
    </View>
  )
}
```

```ts
// Page config: src/pages/index/index.config.ts
export default definePageConfig({
  navigationBarTitleText: 'Home'
})
```

```ts
// App config: src/app.config.ts
export default defineAppConfig({
  pages: [
    'pages/index/index',
    'pages/user/index'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#fff',
    navigationBarTitleText: 'My Mini Program',
    navigationBarTextStyle: 'black'
  },
  tabBar: {
    list: [
      {
        pagePath: 'pages/index/index',
        text: 'Home',
        iconPath: 'assets/home.png',
        selectedIconPath: 'assets/home-active.png'
      },
      {
        pagePath: 'pages/user/index',
        text: 'User',
        iconPath: 'assets/user.png',
        selectedIconPath: 'assets/user-active.png'
      }
    ]
  }
})
```

---

## 5. Build and Deploy | Build and Deploy

### 5.1 Build Production Version | Build Production Version

```bash
# Build for WeChat Mini Program
npm run build:weapp

# Or
taro build --type weapp
```

### 5.2 Upload Code | Upload Code

#### Method 1: Upload via WeChat Developer Tools | Method 1: Upload via WeChat Developer Tools

1. Open WeChat Developer Tools
2. Import the `dist` directory
3. Click "Upload" button in top right
4. Fill in version number and notes
5. Click "Upload"

#### Method 2: Upload via CLI (CI) | Method 2: Upload via CLI (CI)

```bash
# Install miniprogram-ci
npm install miniprogram-ci --save-dev

# Create upload script upload.js
```

```javascript
// upload.js
const ci = require('miniprogram-ci')
;(async () => {
  const project = new ci.Project({
    appid: 'your-app-id',
    type: 'miniProgram',
    projectPath: './dist',
    privateKeyPath: './private.key', // Download from WeChat backend
    ignores: ['node_modules/**/*'],
  })
  
  const previewResult = await ci.preview({
    project,
    desc: 'Preview version',
    qrcodeFormat: 'terminal',
    onProgressUpdate: console.log,
  })
  console.log('Preview QR:', previewResult.subPackageInfo)
})()
```

### 5.3 Submit for Review | Submit for Review

1. Log in to [WeChat Public Platform](https://mp.weixin.qq.com)
2. Go to "Version Management"
3. Find the uploaded version
4. Click "Submit for Review"
5. Fill in review information:
   - Feature description
   - Screenshot
   - Test account (if needed)

6. Wait for review (usually 1-3 days)

### 5.4 Publish | Publish

After review passes:
1. Go to "Version Management"
2. Click "Publish"
3. Users can now access your Mini Program

---

## 6. Common Issues | Common Issues

### 6.1 Domain Whitelist | Domain Whitelist

If your Mini Program needs to access network APIs:

1. Go to WeChat Public Platform
2. "Development" -> "Development Management" -> "Server Domain"
3. Add your API domains:
   - request domain
   - uploadFile domain
   - downloadFile domain

### 6.2 User Authorization | User Authorization

```tsx
// Get user info
Taro.getUserProfile({
  desc: 'Used to display user info',
  success: (res) => {
    console.log(res.userInfo)
  }
})

// Get location
Taro.getLocation({
  type: 'wgs84',
  success: (res) => {
    console.log(res.latitude, res.longitude)
  }
})
```

### 6.3 Payment Integration | Payment Integration

```tsx
// WeChat payment
Taro.requestPayment({
  timeStamp: '',
  nonceStr: '',
  package: '',
  signType: 'MD5',
  paySign: '',
  success: (res) => {
    console.log('Payment success')
  },
  fail: (err) => {
    console.log('Payment failed', err)
  }
})
```

---

## 7. Best Practices | Best Practices

### 7.1 Performance Optimization | Performance Optimization

- Use subpackages for large apps
- Minimize data in `setData`
- Use lazy loading for images
- Avoid long lists without virtualization

### 7.2 Code Standards | Code Standards

- Use TypeScript for type safety
- Use functional components + Hooks
- Separate business logic from UI
- Use CSS modules or Sass

### 7.3 Testing | Testing

- Test in Developer Tools
- Test on real device
- Test different WeChat versions

---

## 8. Resources | Resources

- [Taro Official Documentation](https://taro-docs.jd.com/)
- [WeChat Mini Program Official Documentation](https://developers.weixin.qq.com/miniprogram/dev/framework/)
- [WeChat Mini Program Design Guidelines](https://developers.weixin.qq.com/miniprogram/design/)
- [WeChat Open Platform](https://open.weixin.qq.com/)