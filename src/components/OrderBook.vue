<!-- 盘口卡片：卖盘在上红色、买盘在下绿色，中间最新价，深度背景条按数量比例 -->
<script setup lang="ts">
import { computed } from 'vue'
import { useMarketStore } from '@/stores/market'
import type { OrderView } from '@/types'
const market = useMarketStore()
/** 卖盘显示时最低价贴近中间，所以倒序。 */
const sellOrders = computed(() =>
  [...(market.snapshot?.sellOrders ?? [])].slice(0, 10).reverse())
const buyOrders = computed(() =>
  (market.snapshot?.buyOrders ?? []).slice(0, 10))
const lastPrice = computed(() => market.snapshot?.lastPrice || '-')
/** 深度条宽度百分比，按本侧最大未成交量归一化。 */
function depthWidth(order: OrderView, side: OrderView[]) {
  const max = Math.max(...side.map(o => Number(o.unfilledQuantity)), 0)
  return max === 0 ? '0%' : `${(Number(order.unfilledQuantity) / max) * 100}%`
}
</script>
<template>
  <el-card>
    <template #header>Order Book</template>
    <div class="head"><span>Price</span><span>Quantity</span></div>
    <div v-for="order in sellOrders" :key="order.orderId" class="row sell">
      <span class="depth" :style="{ width: depthWidth(order, sellOrders) }" />
      <span>{{ order.price }}</span><span>{{ order.unfilledQuantity }}</span>
    </div>
    <div class="last">{{ lastPrice }}</div>
    <div v-for="order in buyOrders" :key="order.orderId" class="row buy">
      <span class="depth" :style="{ width: depthWidth(order, buyOrders) }" />
      <span>{{ order.price }}</span><span>{{ order.unfilledQuantity }}</span>
    </div>
  </el-card>
</template>
<style scoped>
.head, .row {
  display: flex; justify-content: space-between;
  padding: 2px 4px; font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.head { font-weight: 600; border-bottom: 1px solid var(--el-border-color-light); }
.row { position: relative; }
.row .depth { position: absolute; right: 0; top: 0; bottom: 0; opacity: 0.12; }
.sell { color: #f56c6c; }
.sell .depth { background: #f56c6c; }
.buy { color: #67c23a; }
.buy .depth { background: #67c23a; }
.last { font-weight: 700; padding: 6px 4px; }
</style>
