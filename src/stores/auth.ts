// 登录状态：token 和邮箱存 localStorage，刷新页面不丢
import { defineStore } from 'pinia'
import { ref } from 'vue'
import http from '@/api/http'
/**
 * 登录状态：token 和邮箱存 localStorage，
 * 刷新页面不丢；后端 token 在 Redis，重启 API 也不丢。
 */
export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem('token') || '')
  const email = ref(localStorage.getItem('email') || '')
  async function login(loginEmail: string, password: string) {
    const { data } = await http.post('/login', { email: loginEmail, password })
    token.value = data.token
    email.value = data.email
    localStorage.setItem('token', data.token)
    localStorage.setItem('email', data.email)
  }
  async function register(registerEmail: string, password: string) {
    await http.post('/register', { email: registerEmail, password })
    await login(registerEmail, password)
  }
  function logout() {
    token.value = ''
    email.value = ''
    localStorage.removeItem('token')
    localStorage.removeItem('email')
  }
  return { token, email, login, register, logout }
})
