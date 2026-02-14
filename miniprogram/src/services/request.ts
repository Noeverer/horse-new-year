import Taro from '@tarojs/taro'

// API Response type
export interface ApiResponse<T = any> {
  code: number
  message: string
  data: T
}

// Request config
interface RequestConfig {
  url: string
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  data?: any
  header?: Record<string, string>
  showLoading?: boolean
  showError?: boolean
}

// Base URL - replace with your actual API URL
const BASE_URL = 'https://api.example.com'

// Request interceptor
const requestInterceptor = (config: RequestConfig) => {
  // Add token to header
  const token = Taro.getStorageSync('token')
  if (token) {
    config.header = {
      ...config.header,
      Authorization: `Bearer ${token}`
    }
  }
  return config
}

// Response interceptor
const responseInterceptor = <T>(response: any): ApiResponse<T> => {
  const { statusCode, data } = response
  
  if (statusCode === 200) {
    if (data.code === 0) {
      return data
    } else {
      // Business error
      throw new Error(data.message || 'Request failed')
    }
  } else if (statusCode === 401) {
    // Token expired, clear and redirect to login
    Taro.removeStorageSync('token')
    Taro.reLaunch({ url: '/pages/user/index' })
    throw new Error('Please login again')
  } else {
    throw new Error(`Network error: ${statusCode}`)
  }
}

// Main request function
export const request = async <T = any>(config: RequestConfig): Promise<T> => {
  const {
    url,
    method = 'GET',
    data,
    header = {},
    showLoading = true,
    showError = true
  } = requestInterceptor(config)

  if (showLoading) {
    Taro.showLoading({ title: 'Loading...' })
  }

  try {
    const response = await Taro.request({
      url: `${BASE_URL}${url}`,
      method,
      data,
      header: {
        'Content-Type': 'application/json',
        ...header
      }
    })

    const result = responseInterceptor<T>(response)
    return result.data
  } catch (error: any) {
    if (showError) {
      Taro.showToast({
        title: error.message || 'Request failed',
        icon: 'none'
      })
    }
    throw error
  } finally {
    if (showLoading) {
      Taro.hideLoading()
    }
  }
}

// GET request
export const get = <T = any>(url: string, params?: any, config?: Partial<RequestConfig>) => {
  return request<T>({
    url: params ? `${url}?${new URLSearchParams(params).toString()}` : url,
    method: 'GET',
    ...config
  })
}

// POST request
export const post = <T = any>(url: string, data?: any, config?: Partial<RequestConfig>) => {
  return request<T>({
    url,
    method: 'POST',
    data,
    ...config
  })
}

// PUT request
export const put = <T = any>(url: string, data?: any, config?: Partial<RequestConfig>) => {
  return request<T>({
    url,
    method: 'PUT',
    data,
    ...config
  })
}

// DELETE request
export const del = <T = any>(url: string, config?: Partial<RequestConfig>) => {
  return request<T>({
    url,
    method: 'DELETE',
    ...config
  })
}

export default {
  request,
  get,
  post,
  put,
  del
}