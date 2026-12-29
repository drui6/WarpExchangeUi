<!-- 账户卡片组件：未登录显示登录表单，已登录显示用户信息、资产与充值 -->
<script setup lang="ts">
// Element Plus 消息提示
import { ElMessage } from 'element-plus'
// 用户 store 与子组件
import { useUserStore } from '@/stores/user'
import LoginForm from '@/components/LoginForm.vue'
import AssetTable from '@/components/AssetTable.vue'
import DepositForm from '@/components/DepositForm.vue'

/** 用户 store */
const user = useUserStore()

/** 登出：清空本地登录态并提示 */
function handleLogout() {
  user.logout()
  ElMessage.success('已登出')
}
</script>

<template>
  <el-card class="panel" shadow="never">
    <template #header>
      <span>账户</span>
    </template>
    <LoginForm v-if="!user.isLoggedIn" />
    <div v-else class="account-body">
      <div class="user-line">
        <span>{{ user.email }}</span>
        <el-button size="small" @click="handleLogout">登出</el-button>
      </div>
      <h4>资产</h4>
      <AssetTable />
      <h4>充值</h4>
      <DepositForm />
    </div>
  </el-card>
</template>

<style scoped>
.account-body h4 {
  margin: 12px 0 8px;
  font-size: 13px;
  color: #8b949e;
}

.user-line {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
</style>
