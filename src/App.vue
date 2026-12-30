<!-- 根组件：顶栏 + 未登录登录卡 + 已登录三栏布局（行情、资产、下单、盘口） -->
<script setup lang="ts">
// Vue 生命周期与响应式引用
import { onMounted, ref } from 'vue'
// 登录状态 store
import { useAuthStore } from '@/stores/auth'
// 行情状态 store
import { useMarketStore } from '@/stores/market'
// 资产卡片组件
import BalanceCard from '@/components/BalanceCard.vue'
// 下单卡片组件
import OrderForm from '@/components/OrderForm.vue'
// 盘口卡片组件
import OrderBook from '@/components/OrderBook.vue'
// K 线卡片组件
import KLineChart from '@/components/KLineChart.vue'
// 订单表格组件
import OrderTable from '@/components/OrderTable.vue'
// 最近成交组件
import RecentTicks from '@/components/RecentTicks.vue'
// 初始化登录状态 store
const auth = useAuthStore()
// 初始化行情状态 store
const market = useMarketStore()
// 登录/注册邮箱输入框
const loginEmail = ref('')
// 登录/注册密码输入框
const loginPassword = ref('')
// 当前是注册模式还是登录模式
const isRegister = ref(false)
// 提交登录或注册
async function submitAuth() {
  // 注册模式先注册再自动登录
  if (isRegister.value) {
    // 调用注册接口
    await auth.register(loginEmail.value, loginPassword.value)
  } else {
    // 登录模式直接登录
    await auth.login(loginEmail.value, loginPassword.value)
  }
}
// 组件挂载后建立行情 WebSocket 连接
onMounted(() => market.connect())
</script>
<template>
  <div class="page">
    <!-- 顶栏：Logo 与当前登录用户 -->
    <header class="topbar">
      <div class="logo">⚡ Warp Exchange</div>
      <div v-if="auth.token" class="user">
        <span>{{ auth.email }}</span>
        <el-button link type="primary" @click="auth.logout()">Sign Out</el-button>
      </div>
    </header>
    <!-- 未登录：登录/注册卡片 -->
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
    <!-- 已登录：左栏资产下单、中栏 K 线与订单、右栏盘口与成交 -->
    <main v-else class="layout">
      <section class="col-left">
        <BalanceCard />
        <OrderForm />
      </section>
      <section class="col-center">
        <KLineChart />
        <OrderTable />
      </section>
      <section class="col-right">
        <OrderBook />
        <RecentTicks />
      </section>
    </main>
  </div>
</template>
<style scoped>
.page { min-height: 100vh; background: var(--el-bg-color-page); }
.topbar {
  display: flex; justify-content: space-between; align-items: center;
  padding: 10px 20px; background: var(--el-bg-color);
  border-bottom: 1px solid var(--el-border-color-light);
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
