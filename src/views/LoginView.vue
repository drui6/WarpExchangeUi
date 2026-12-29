<!-- 登录页：独立的登录/注册入口 -->
<script setup lang="ts">
// 路由与用户 store、登录表单组件
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import LoginForm from '@/components/LoginForm.vue'

/** 用户 store */
const user = useUserStore()
/** 路由实例 */
const router = useRouter()
</script>

<template>
  <div class="login-wrap">
    <el-card class="panel login-card" shadow="never">
      <template #header>
        <span>{{ user.isLoggedIn ? '当前账户' : '登录 / 注册' }}</span>
      </template>
      <div v-if="user.isLoggedIn" class="logged-in">
        <p>已登录：{{ user.email }}</p>
        <el-button type="primary" @click="router.push('/')">返回交易页</el-button>
      </div>
      <LoginForm v-else />
    </el-card>
  </div>
</template>

<style scoped>
.login-wrap {
  display: flex;
  justify-content: center;
  padding-top: 40px;
}

.login-card {
  width: 360px;
}

.logged-in {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}
</style>
