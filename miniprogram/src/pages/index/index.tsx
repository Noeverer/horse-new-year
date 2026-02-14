import { View, Text, Image, Swiper, SwiperItem } from '@tarojs/components'
import Taro, { useDidShow, usePullDownRefresh } from '@tarojs/taro'
import { useState, useCallback } from 'react'
import './index.scss'

// Banner data type
interface Banner {
  id: number
  image: string
  title: string
  url?: string
}

// Navigation item type
interface NavItem {
  id: number
  icon: string
  title: string
  path: string
}

// Content item type
interface ContentItem {
  id: number
  title: string
  cover: string
  author: string
  viewCount: number
  createTime: string
}

export default function Index() {
  const [banners] = useState<Banner[]>([
    { id: 1, image: 'https://via.placeholder.com/750x300', title: 'Banner 1' },
    { id: 2, image: 'https://via.placeholder.com/750x300', title: 'Banner 2' },
    { id: 3, image: 'https://via.placeholder.com/750x300', title: 'Banner 3' }
  ])

  const [navItems] = useState<NavItem[]>([
    { id: 1, icon: 'home', title: 'Feature 1', path: '/pages/feature1/index' },
    { id: 2, icon: 'user', title: 'Feature 2', path: '/pages/feature2/index' },
    { id: 3, icon: 'setting', title: 'Feature 3', path: '/pages/feature3/index' },
    { id: 4, icon: 'info', title: 'Feature 4', path: '/pages/feature4/index' }
  ])

  const [contentList, setContentList] = useState<ContentItem[]>([
    { id: 1, title: 'Content Title 1', cover: 'https://via.placeholder.com/200x150', author: 'Author 1', viewCount: 100, createTime: '2026-02-14' },
    { id: 2, title: 'Content Title 2', cover: 'https://via.placeholder.com/200x150', author: 'Author 2', viewCount: 200, createTime: '2026-02-13' },
    { id: 3, title: 'Content Title 3', cover: 'https://via.placeholder.com/200x150', author: 'Author 3', viewCount: 300, createTime: '2026-02-12' }
  ])

  const [loading, setLoading] = useState(false)

  // Page show
  useDidShow(() => {
    console.log('Home page shown')
  })

  // Pull down refresh
  usePullDownRefresh(() => {
    setLoading(true)
    // Simulate data refresh
    setTimeout(() => {
      setLoading(false)
      Taro.stopPullDownRefresh()
      Taro.showToast({
        title: 'Refreshed',
        icon: 'success'
      })
    }, 1000)
  })

  // Navigate to page
  const handleNavClick = useCallback((item: NavItem) => {
    Taro.navigateTo({
      url: item.path
    })
  }, [])

  // Navigate to content detail
  const handleContentClick = useCallback((item: ContentItem) => {
    Taro.navigateTo({
      url: `/pages/content/index?id=${item.id}`
    })
  }, [])

  // Banner click
  const handleBannerClick = useCallback((banner: Banner) => {
    if (banner.url) {
      Taro.navigateTo({
        url: banner.url
      })
    }
  }, [])

  return (
    <View className='index-page'>
      {/* Search Bar */}
      <View className='search-bar' onClick={() => Taro.navigateTo({ url: '/pages/search/index' })}>
        <Text className='search-icon'>Search</Text>
        <Text className='search-placeholder'>Search content...</Text>
      </View>

      {/* Banner Carousel */}
      <Swiper
        className='banner-swiper'
        indicatorDots
        autoplay
        interval={3000}
        duration={500}
        circular
      >
        {banners.map(banner => (
          <SwiperItem key={banner.id} onClick={() => handleBannerClick(banner)}>
            <Image
              className='banner-image'
              src={banner.image}
              mode='aspectFill'
            />
          </SwiperItem>
        ))}
      </Swiper>

      {/* Navigation Grid */}
      <View className='nav-grid'>
        {navItems.map(item => (
          <View
            key={item.id}
            className='nav-item'
            onClick={() => handleNavClick(item)}
          >
            <View className='nav-icon'>{item.icon}</View>
            <Text className='nav-title'>{item.title}</Text>
          </View>
        ))}
      </View>

      {/* Content List */}
      <View className='content-section'>
        <View className='section-header'>
          <Text className='section-title'>Recommended</Text>
          <Text className='section-more' onClick={() => Taro.navigateTo({ url: '/pages/list/index' })}>
            More
          </Text>
        </View>

        <View className='content-list'>
          {contentList.map(item => (
            <View
              key={item.id}
              className='content-item'
              onClick={() => handleContentClick(item)}
            >
              <Image
                className='content-cover'
                src={item.cover}
                mode='aspectFill'
              />
              <View className='content-info'>
                <Text className='content-title'>{item.title}</Text>
                <View className='content-meta'>
                  <Text className='content-author'>{item.author}</Text>
                  <Text className='content-views'>{item.viewCount} views</Text>
                </View>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* Loading indicator */}
      {loading && (
        <View className='loading'>
          <Text>Loading...</Text>
        </View>
      )}
    </View>
  )
}