// Axios 实例：统一走 /api，自动带 token，错误统一弹提示
import axios from 'axios'
import { ElMessage } from 'element-plus'
/**
 * HTTP 客户端：所有 API 请求走这里。
 * 自动带登录 token，错误统一弹提示，
 * 组件里不用每个请求都写一遍。
 */
const http = axios.create({ baseURL: '/api', timeout: 10000 })
http.interceptors.request.use(config => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})
http.interceptors.response.use(
  response => response,
  error => {
    const message = error.response?.data?.error || error.message || '请求失败'
    ElMessage.error(message)
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('email')
    }
    return Promise.reject(error)
  }
)
export default http
