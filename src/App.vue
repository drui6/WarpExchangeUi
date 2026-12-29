<!-- 根组件：顶部标题与导航，下面是路由页面 -->
<script setup lang="ts">
// 路由导航与当前路由
import { useRoute, useRouter } from 'vue-router'
// 用户 store：导航栏显示登录态
import { useUserStore } from '@/stores/user'

/** 用户 store */
const user = useUserStore()
/** 路由实例 */
const router = useRouter()
/** 当前路由 */
const route = useRoute()

/**
 * 跳转到指定页面。
 * @param path 目标路径
 */
function go(path: string) {
  router.push(path)
}
</script>

<template>
  <div class="app-shell">
    <header class="app-header">
      <h1>Warp Exchange · BTC/USD</h1>
      <nav class="app-nav">
        <el-button
          :type="route.path === '/' ? 'primary' : 'default'"
          size="small"
          @click="go('/')"
        >
          交易
        </el-button>
        <el-button
          :type="route.path === '/login' ? 'primary' : 'default'"
          size="small"
          @click="go('/login')"
        >
          {{ user.isLoggedIn ? '账户' : '登录' }}
        </el-button>
      </nav>
    </header>
    <router-view />
  </div>
</template>

<style scoped>
.app-shell {
  padding: 20px;
}

.app-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.app-header h1 {
  font-size: 20px;
  margin: 0;
}

.app-nav {
  display: flex;
  gap: 8px;
}
</style>
