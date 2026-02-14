import { View, Text, Image, Button } from '@tarojs/components'
import Taro, { useDidShow } from '@tarojs/taro'
import { useState, useCallback } from 'react'
import './index.scss'

// User info type
interface UserInfo {
  id: string
  nickname: string
  avatar: string
  description?: string
  favoritesCount: number
  postsCount: number
  commentsCount: number
}

// Menu item type
interface MenuItem {
  id: string
  icon: string
  title: string
  path: string
  badge?: number
}

export default function User() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null)

  const menuItems: MenuItem[] = [
    { id: 'favorites', icon: 'star', title: 'My Favorites', path: '/pages/favorites/index', badge: userInfo?.favoritesCount },
    { id: 'posts', icon: 'edit', title: 'My Posts', path: '/pages/posts/index', badge: userInfo?.postsCount },
    { id: 'comments', icon: 'message', title: 'My Comments', path: '/pages/comments/index' },
    { id: 'settings', icon: 'setting', title: 'Settings', path: '/pages/settings/index' },
    { id: 'about', icon: 'info', title: 'About Us', path: '/pages/about/index' },
    { id: 'contact', icon: 'phone', title: 'Contact Us', path: '/pages/contact/index' }
  ]

  useDidShow(() => {
    // Check login status
    const token = Taro.getStorageSync('token')
    if (token) {
      setIsLoggedIn(true)
      // Load user info
      loadUserInfo()
    }
  })

  // Load user info
  const loadUserInfo = async () => {
    try {
      // Simulate API call
      setUserInfo({
        id: '1',
        nickname: 'User',
        avatar: 'https://via.placeholder.com/100',
        description: 'This is my description',
        favoritesCount: 10,
        postsCount: 5,
        commentsCount: 20
      })
    } catch (error) {
      console.error('Failed to load user info:', error)
    }
  }

  // Handle login
  const handleLogin = useCallback(async () => {
    try {
      // Get user profile
      const { userInfo: profile } = await Taro.getUserProfile({
        desc: 'Used to display user info'
      })
      
      // Get login code
      const { code } = await Taro.login()
      
      // Send to backend for verification
      // const res = await request('/api/user/login', { code, userInfo: profile })
      
      // Simulate successful login
      Taro.setStorageSync('token', 'mock_token')
      setIsLoggedIn(true)
      setUserInfo({
        id: '1',
        nickname: profile.nickName,
        avatar: profile.avatarUrl,
        favoritesCount: 0,
        postsCount: 0,
        commentsCount: 0
      })
      
      Taro.showToast({
        title: 'Login successful',
        icon: 'success'
      })
    } catch (error) {
      console.error('Login failed:', error)
      Taro.showToast({
        title: 'Login failed',
        icon: 'none'
      })
    }
  }, [])

  // Handle logout
  const handleLogout = useCallback(() => {
    Taro.showModal({
      title: 'Confirm',
      content: 'Are you sure you want to logout?',
      success: (res) => {
        if (res.confirm) {
          Taro.removeStorageSync('token')
          setIsLoggedIn(false)
          setUserInfo(null)
          Taro.showToast({
            title: 'Logged out',
            icon: 'success'
          })
        }
      }
    })
  }, [])

  // Navigate to menu page
  const handleMenuClick = useCallback((item: MenuItem) => {
    if (!isLoggedIn) {
      Taro.showToast({
        title: 'Please login first',
        icon: 'none'
      })
      return
    }
    Taro.navigateTo({
      url: item.path
    })
  }, [isLoggedIn])

  return (
    <View className='user-page'>
      {/* User Header */}
      <View className='user-header'>
        {isLoggedIn && userInfo ? (
          <View className='user-info'>
            <Image
              className='user-avatar'
              src={userInfo.avatar}
              mode='aspectFill'
            />
            <View className='user-detail'>
              <Text className='user-nickname'>{userInfo.nickname}</Text>
              {userInfo.description && (
                <Text className='user-description'>{userInfo.description}</Text>
              )}
            </View>
            <Button className='logout-btn' onClick={handleLogout}>
              Logout
            </Button>
          </View>
        ) : (
          <View className='login-section'>
            <View className='login-avatar'>
              <Text>Avatar</Text>
            </View>
            <Button className='login-btn' onClick={handleLogin}>
              WeChat Login
            </Button>
          </View>
        )}
      </View>

      {/* Stats */}
      {isLoggedIn && userInfo && (
        <View className='user-stats'>
          <View className='stat-item'>
            <Text className='stat-value'>{userInfo.favoritesCount}</Text>
            <Text className='stat-label'>Favorites</Text>
          </View>
          <View className='stat-item'>
            <Text className='stat-value'>{userInfo.postsCount}</Text>
            <Text className='stat-label'>Posts</Text>
          </View>
          <View className='stat-item'>
            <Text className='stat-value'>{userInfo.commentsCount}</Text>
            <Text className='stat-label'>Comments</Text>
          </View>
        </View>
      )}

      {/* Menu List */}
      <View className='menu-list'>
        {menuItems.map(item => (
          <View
            key={item.id}
            className='menu-item'
            onClick={() => handleMenuClick(item)}
          >
            <View className='menu-left'>
              <Text className='menu-icon'>{item.icon}</Text>
              <Text className='menu-title'>{item.title}</Text>
            </View>
            <View className='menu-right'>
              {item.badge !== undefined && item.badge > 0 && (
                <View className='menu-badge'>
                  <Text>{item.badge}</Text>
                </View>
              )}
              <Text className='menu-arrow'>{'>'}</Text>
            </View>
          </View>
        ))}
      </View>

      {/* Version Info */}
      <View className='version-info'>
        <Text>Version 1.0.0</Text>
      </View>
    </View>
  )
}