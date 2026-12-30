// 路由实例：当前由 App.vue 直接渲染登录与三栏骨架，后续页面接入时再补充路由表
import { createRouter, createWebHashHistory } from 'vue-router'

/** 路由实例 */
const router = createRouter({
  history: createWebHashHistory(),
  routes: []
})

// 导出路由实例
export default router
