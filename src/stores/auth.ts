// 登录状态：token 和邮箱存 localStorage，刷新页面不丢
import { defineStore } from 'pinia'
// Vue 响应式引用
import { ref } from 'vue'
// HTTP 客户端
import http from '@/api/http'
/**
 * 登录状态：token 和邮箱存 localStorage，
 * 刷新页面不丢；后端 token 在 Redis，重启 API 也不丢。
 */
export const useAuthStore = defineStore('auth', () => {
  // 登录 token，初始值取自本地存储
  const token = ref(localStorage.getItem('token') || '')
  // 登录邮箱，初始值取自本地存储
  const email = ref(localStorage.getItem('email') || '')
  // 登录：调接口并持久化 token 与邮箱
  async function login(loginEmail: string, password: string) {
    // 请求登录接口
    const { data } = await http.post('/login', { email: loginEmail, password })
    // 更新内存中的 token
    token.value = data.token
    // 更新内存中的邮箱
    email.value = data.email
    // token 写入本地存储，刷新不丢
    localStorage.setItem('token', data.token)
    // 邮箱写入本地存储，刷新不丢
    localStorage.setItem('email', data.email)
  }
  // 注册：先注册再自动登录
  async function register(registerEmail: string, password: string) {
    // 请求注册接口
    await http.post('/register', { email: registerEmail, password })
    // 注册成功后直接登录
    await login(registerEmail, password)
  }
  // 退出登录：清空内存与本地存储
  function logout() {
    // 清空内存中的 token
    token.value = ''
    // 清空内存中的邮箱
    email.value = ''
    // 删除本地存储的 token
    localStorage.removeItem('token')
    // 删除本地存储的邮箱
    localStorage.removeItem('email')
  }
  // 暴露给组件使用的状态与方法
  return { token, email, login, register, logout }
})
