<!-- 根组件：顶栏 + 未登录登录卡 + 已登录三栏布局（行情、资产、下单、盘口） -->
<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useMarketStore } from '@/stores/market'
import BalanceCard from '@/components/BalanceCard.vue'
import OrderForm from '@/components/OrderForm.vue'
import OrderBook from '@/components/OrderBook.vue'
import KLineChart from '@/components/KLineChart.vue'
import OrderTable from '@/components/OrderTable.vue'
import RecentTicks from '@/components/RecentTicks.vue'
const auth = useAuthStore()
const market = useMarketStore()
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
onMounted(() => market.connect())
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
