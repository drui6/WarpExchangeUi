// Axios 实例：统一走 /api，自动带 token，错误统一弹提示
import axios from 'axios'
// Element Plus 全局消息提示
import { ElMessage } from 'element-plus'
/**
 * HTTP 客户端：所有 API 请求走这里。
 * 自动带登录 token，错误统一弹提示，
 * 组件里不用每个请求都写一遍。
 */
const http = axios.create({ baseURL: '/api', timeout: 10000 })
// 请求拦截器：自动附带登录 token
http.interceptors.request.use(config => {
  // 从本地存储读取 token
  const token = localStorage.getItem('token')
  // 有 token 时写入 Authorization 头
  if (token) {
    // 拼接 Bearer 前缀
    config.headers.Authorization = `Bearer ${token}`
  }
  // 放行请求配置
  return config
})
// 响应拦截器：统一弹错误提示并处理 401
http.interceptors.response.use(
  response => response,
  error => {
    // 优先取后端返回的 error 字段
    const message = error.response?.data?.error || error.message || '请求失败'
    // 弹出错误提示
    ElMessage.error(message)
    // 401 未登录：清理本地登录态
    if (error.response?.status === 401) {
      // 清掉 token
      localStorage.removeItem('token')
      // 清掉邮箱
      localStorage.removeItem('email')
    }
    // 继续抛出错误，交给调用方处理
    return Promise.reject(error)
  }
)
// 导出 HTTP 客户端实例
export default http
