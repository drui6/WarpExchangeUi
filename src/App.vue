<!-- 根组件：顶栏 + 未登录登录卡 + 已登录三栏骨架 -->
<script setup lang="ts">
// Vue 响应式与登录状态 store
import { ref } from 'vue'
import { useAuthStore } from '@/stores/auth'
const auth = useAuthStore()
const loginEmail = ref('')
const loginPassword = ref('')
const isRegister = ref(false)
async function submitAuth() {
  if (isRegister.value) {
    await auth.register(loginEmail.value, loginPassword.value)
  } else {
    await auth.login(loginEmail.value, loginPassword.value)
  }
}
</script>
<template>
  <div class="page">
    <header class="topbar">
      <div class="logo">⚡ Warp Exchange</div>
      <div v-if="auth.token" class="user">
        <span>{{ auth.email }}</span>
        <el-button link type="primary" @click="auth.logout()">Sign Out</el-button>
      </div>
    </header>
    <div v-if="!auth.token" class="login-wrap">
      <el-card class="login-card">
        <h2>{{ isRegister ? 'Register' : 'Sign In' }}</h2>
        <el-input v-model="loginEmail" placeholder="Email" />
        <el-input v-model="loginPassword" type="password" placeholder="Password" show-password />
        <el-button type="primary" class="full" @click="submitAuth">
          {{ isRegister ? 'Register' : 'Sign In' }}
        </el-button>
        <el-button link class="full" @click="isRegister = !isRegister">
          {{ isRegister ? '已有账号，去登录' : '没有账号，去注册' }}
        </el-button>
      </el-card>
    </div>
    <main v-else class="layout">
      <section class="col-left">
        <el-card><template #header>Balance</template>待接入</el-card>
        <el-card><template #header>Order Form</template>待接入</el-card>
      </section>
      <section class="col-center">
        <el-card><template #header>Chart</template>待接入</el-card>
        <el-card>Active / History Orders 待接入</el-card>
      </section>
      <section class="col-right">
        <el-card><template #header>Order Book</template>待接入</el-card>
        <el-card><template #header>Recent Ticks</template>待接入</el-card>
      </section>
    </main>
  </div>
</template>
<style scoped>
.page { min-height: 100vh; background: #f5f7fa; }
.topbar {
  display: flex; justify-content: space-between; align-items: center;
  padding: 10px 20px; background: #fff; border-bottom: 1px solid #e4e7ed;
}
.logo { font-size: 18px; font-weight: 600; color: #409eff; }
.user { display: flex; gap: 12px; align-items: center; }
.login-wrap { display: flex; justify-content: center; padding-top: 80px; }
.login-card { width: 360px; display: flex; flex-direction: column; gap: 12px; }
.login-card :deep(.el-card__body) { display: flex; flex-direction: column; gap: 12px; }
.full { width: 100%; }
.layout {
  display: grid; grid-template-columns: 300px 1fr 320px;
  gap: 16px; padding: 16px; align-items: start;
}
.col-left, .col-center, .col-right { display: flex; flex-direction: column; gap: 16px; }
</style>
