// 用户状态：登录态、资产、活动订单
import { defineStore } from 'pinia'
import { http, TOKEN_KEY, EMAIL_KEY } from '@/api/http'
import type { Asset, LoginResult, Order } from '@/types/market'

/** 用户与账户数据 store */
export const useUserStore = defineStore('user', {
  state: () => ({
    /** 登录 token，用于 Authorization 头 */
    token: localStorage.getItem(TOKEN_KEY) as string | null,
    /** 当前登录邮箱，仅用于页面显示 */
    email: localStorage.getItem(EMAIL_KEY) as string | null,
    /** 当前用户资产 */
    assets: [] as Asset[],
    /** 当前用户活动订单 */
    orders: [] as Order[]
  }),
  getters: {
    /** 是否已登录 */
    isLoggedIn: (state) => Boolean(state.token)
  },
  actions: {
    /** 注册新用户（不自动登录） */
    async register(email: string, password: string) {
      await http.post('/register', { email, password })
    },
    /** 登录：保存 token 和邮箱，再拉取账户数据 */
    async login(email: string, password: string) {
      const { data } = await http.post<LoginResult>('/login', { email, password })
      this.token = data.token
      this.email = data.email
      localStorage.setItem(TOKEN_KEY, data.token)
      localStorage.setItem(EMAIL_KEY, data.email)
      await this.refreshAccount()
    },
    /** 登出：清空本地登录态与账户数据 */
    logout() {
      this.token = null
      this.email = null
      this.assets = []
      this.orders = []
      localStorage.removeItem(TOKEN_KEY)
      localStorage.removeItem(EMAIL_KEY)
    },
    /** 拉取资产与活动订单；未登录时跳过 */
    async refreshAccount() {
      if (!this.token) return
      const [assetsRes, ordersRes] = await Promise.all([
        http.get<Asset[]>('/assets'),
        http.get<Order[]>('/orders')
      ])
      this.assets = assetsRes.data
      this.orders = ordersRes.data
    }
  }
})
