<!-- 登录/注册表单组件：未登录时显示邮箱密码输入框 -->
<script setup lang="ts">
// Vue 响应式与 Element Plus 消息提示
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { useRouter, useRoute } from 'vue-router'
// 用户 store
import { useUserStore } from '@/stores/user'

/** 用户 store */
const user = useUserStore()
/** 路由实例 */
const router = useRouter()
/** 当前路由 */
const route = useRoute()

/** 邮箱输入值 */
const email = ref('')
/** 密码输入值 */
const password = ref('')
/** 登录请求进行中 */
const loggingIn = ref(false)
/** 注册请求进行中 */
const registering = ref(false)

/** 注册：成功后提示去登录，不自动登录 */
async function handleRegister() {
  if (!email.value || !password.value) {
    ElMessage.warning('请输入邮箱和密码')
    return
  }
  registering.value = true
  try {
    await user.register(email.value, password.value)
    ElMessage.success('注册成功，请登录')
  } catch (e) {
    ElMessage.error('注册失败：' + (e as Error).message)
  } finally {
    registering.value = false
  }
}

/** 登录：成功后保存 token 并回到交易页 */
async function handleLogin() {
  if (!email.value || !password.value) {
    ElMessage.warning('请输入邮箱和密码')
    return
  }
  loggingIn.value = true
  try {
    await user.login(email.value, password.value)
    ElMessage.success('登录成功')
    if (route.path !== '/') {
      router.push('/')
    }
  } catch (e) {
    ElMessage.error('登录失败：' + (e as Error).message)
  } finally {
    loggingIn.value = false
  }
}
</script>

<template>
  <el-form label-position="top" @submit.prevent>
    <el-form-item label="邮箱">
      <el-input v-model="email" placeholder="邮箱" />
    </el-form-item>
    <el-form-item label="密码">
      <el-input v-model="password" type="password" placeholder="密码" show-password />
    </el-form-item>
    <div class="auth-actions">
      <el-button :loading="registering" @click="handleRegister">注册</el-button>
      <el-button type="primary" :loading="loggingIn" @click="handleLogin">登录</el-button>
    </div>
  </el-form>
</template>

<style scoped>
.auth-actions {
  display: flex;
  gap: 8px;
}
</style>
