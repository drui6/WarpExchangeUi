// Axios 封装：统一走 /api 前缀（Vite 代理到 8081），自动带 token，统一提取错误信息
import axios, { AxiosError } from 'axios'

/** 本地登录态 key，与旧页面保持一致 */
export const TOKEN_KEY = 'warpToken'
export const EMAIL_KEY = 'warpEmail'

/** 全局 HTTP 客户端 */
export const http = axios.create({
  baseURL: '/api',
  timeout: 10000
})

// 请求拦截：从 localStorage 取 token 放进 Authorization 头
http.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY)
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// 响应拦截：把后端 {"error": "..."} 转成带 status 的 Error，方便页面区分 401
http.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ error?: string }>) => {
    const status = error.response?.status ?? 0
    const message = error.response?.data?.error || error.message || `HTTP ${status}`
    const wrapped = new Error(message) as Error & { status?: number }
    wrapped.status = status
    return Promise.reject(wrapped)
  }
)
