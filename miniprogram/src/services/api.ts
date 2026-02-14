import { get, post, put, del } from './request'

// ==================== User Module ====================

// User login
export const userLogin = (data: { code: string; userInfo: any }) => {
  return post('/api/user/login', data)
}

// Get user info
export const getUserInfo = () => {
  return get('/api/user/info')
}

// Update user info
export const updateUserInfo = (data: { nickname?: string; avatar?: string; description?: string }) => {
  return put('/api/user/info', data)
}

// ==================== Content Module ====================

// Get content list
export const getContentList = (params: { page: number; pageSize: number; categoryId?: string }) => {
  return get('/api/content/list', params)
}

// Get content detail
export const getContentDetail = (id: string) => {
  return get(`/api/content/${id}`)
}

// Like content
export const likeContent = (id: string) => {
  return post(`/api/content/${id}/like`)
}

// Unlike content
export const unlikeContent = (id: string) => {
  return del(`/api/content/${id}/like`)
}

// Favorite content
export const favoriteContent = (id: string) => {
  return post(`/api/content/${id}/favorite`)
}

// Unfavorite content
export const unfavoriteContent = (id: string) => {
  return del(`/api/content/${id}/favorite`)
}

// ==================== Comment Module ====================

// Get comment list
export const getCommentList = (contentId: string, params: { page: number; pageSize: number }) => {
  return get(`/api/content/${contentId}/comments`, params)
}

// Add comment
export const addComment = (data: { contentId: string; content: string; parentId?: string }) => {
  return post('/api/comment/add', data)
}

// Delete comment
export const deleteComment = (id: string) => {
  return del(`/api/comment/${id}`)
}

// Like comment
export const likeComment = (id: string) => {
  return post(`/api/comment/${id}/like`)
}

// ==================== Category Module ====================

// Get category list
export const getCategoryList = () => {
  return get('/api/category/list')
}

// ==================== Search Module ====================

// Search content
export const searchContent = (params: { keyword: string; page: number; pageSize: number }) => {
  return get('/api/search', params)
}

// Get hot search keywords
export const getHotSearch = () => {
  return get('/api/search/hot')
}

// ==================== User Data Module ====================

// Get user favorites
export const getUserFavorites = (params: { page: number; pageSize: number }) => {
  return get('/api/user/favorites', params)
}

// Get user posts
export const getUserPosts = (params: { page: number; pageSize: number }) => {
  return get('/api/user/posts', params)
}

// Get user comments
export const getUserComments = (params: { page: number; pageSize: number }) => {
  return get('/api/user/comments', params)
}

// ==================== Upload Module ====================

// Upload image
export const uploadImage = (filePath: string) => {
  return new Promise((resolve, reject) => {
    const token = Taro.getStorageSync('token')
    Taro.uploadFile({
      url: '/api/upload/image',
      filePath,
      name: 'file',
      header: {
        Authorization: `Bearer ${token}`
      },
      success: (res) => {
        const data = JSON.parse(res.data)
        if (data.code === 0) {
          resolve(data.data)
        } else {
          reject(new Error(data.message))
        }
      },
      fail: (err) => {
        reject(err)
      }
    })
  })
}

// ==================== Export ====================

export default {
  // User
  userLogin,
  getUserInfo,
  updateUserInfo,
  
  // Content
  getContentList,
  getContentDetail,
  likeContent,
  unlikeContent,
  favoriteContent,
  unfavoriteContent,
  
  // Comment
  getCommentList,
  addComment,
  deleteComment,
  likeComment,
  
  // Category
  getCategoryList,
  
  // Search
  searchContent,
  getHotSearch,
  
  // User Data
  getUserFavorites,
  getUserPosts,
  getUserComments,
  
  // Upload
  uploadImage
}

// Import Taro for upload function
import Taro from '@tarojs/taro'