// 路由：交易页与登录页；用 hash 模式方便 dist 直接托管到静态目录或 Nginx 无需额外回退配置
import { createRouter, createWebHashHistory } from 'vue-router'
import TradeView from '@/views/TradeView.vue'
import LoginView from '@/views/LoginView.vue'

/** 路由实例 */
const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      name: 'trade',
      component: TradeView
    },
    {
      path: '/login',
      name: 'login',
      component: LoginView
    }
  ]
})

export default router
