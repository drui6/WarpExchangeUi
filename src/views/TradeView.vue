<!-- 交易页：账户、行情、盘口、下单与我的订单，行情走 WebSocket，资产订单 2 秒轮询 -->
<script setup lang="ts">
// Vue 生命周期、Element Plus 消息提示、store 与子组件
import { onBeforeUnmount, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/user'
import { useMarketStore } from '@/stores/market'
import AccountPanel from '@/components/AccountPanel.vue'
import MarketPanel from '@/components/MarketPanel.vue'
import OrderBook from '@/components/OrderBook.vue'
import OrderForm from '@/components/OrderForm.vue'
import MyOrders from '@/components/MyOrders.vue'

/** 用户 store */
const user = useUserStore()
/** 行情 store */
const market = useMarketStore()
/** 账户轮询定时器 */
let pollTimer: number | null = null

/** 登录失效：清空本地状态并提示重新登录 */
function handleSessionExpired() {
  user.logout()
  ElMessage.warning('登录已失效，请重新登录')
}

/** 拉取账户数据，失败视为登录失效 */
async function refreshSafely() {
  if (!user.isLoggedIn) return
  try {
    await user.refreshAccount()
  } catch {
    handleSessionExpired()
  }
}

onMounted(() => {
  // 行情靠 WebSocket 推送，进入页面建立长连接（store 内部自动重连）
  market.connect()
  refreshSafely()
  // 资产和我的订单每 2 秒轮询，行情不轮询
  pollTimer = window.setInterval(refreshSafely, 2000)
})

onBeforeUnmount(() => {
  if (pollTimer !== null) {
    window.clearInterval(pollTimer)
    pollTimer = null
  }
})
</script>

<template>
  <div class="trade-grid">
    <AccountPanel />
    <MarketPanel />
    <OrderBook />
    <el-card class="panel" shadow="never">
      <template #header>
        <span>下单</span>
      </template>
      <OrderForm />
      <h4 class="orders-title">我的活动订单</h4>
      <MyOrders />
    </el-card>
  </div>
</template>

<style scoped>
.trade-grid {
  display: grid;
  grid-template-columns: 300px minmax(420px, 1fr) 240px 360px;
  gap: 16px;
  align-items: start;
}

@media (max-width: 1360px) {
  .trade-grid {
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  }
}

.orders-title {
  margin: 16px 0 8px;
  font-size: 13px;
  color: #8b949e;
}
</style>
