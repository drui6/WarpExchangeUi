<!-- 盘口卡片：按价位聚合，卖盘在上红色、买盘在下绿色，中间最新价，深度背景条按数量比例 -->
<script setup lang="ts">
import { computed } from 'vue'
import { useMarketStore } from '@/stores/market'
import type { OrderView } from '@/types'
const market = useMarketStore()
/** 按价格聚合订单：同价位数量相加，一行一个价位档。 */
function aggregate(orders: OrderView[], descending: boolean) {
  const byPrice = new Map<string, number>()
  for (const order of orders) {
    byPrice.set(order.price, (byPrice.get(order.price) ?? 0) + Number(order.unfilledQuantity))
  }
  return [...byPrice.entries()]
    .map(([price, quantity]) => ({ price, quantity: quantity.toFixed(2) }))
    .sort((a, b) => descending
      ? Number(b.price) - Number(a.price)
      : Number(a.price) - Number(b.price))
    .slice(0, 10)
}
/** 卖盘升序取前 10 后倒序，最低卖价贴近中间最新价。 */
const sellOrders = computed(() =>
  aggregate(market.snapshot?.sellOrders ?? [], false).reverse())
/** 买盘降序，最高买价贴近中间最新价。 */
const buyOrders = computed(() =>
  aggregate(market.snapshot?.buyOrders ?? [], true))
const lastPrice = computed(() => market.snapshot?.lastPrice || '-')
/** 深度条宽度百分比，按本侧最大未成交量归一化。 */
function depthWidth(order: { quantity: string }, side: { quantity: string }[]) {
  const max = Math.max(...side.map(o => Number(o.quantity)), 0)
  return max === 0 ? '0%' : `${(Number(order.quantity) / max) * 100}%`
}
</script>
<template>
  <el-card>
    <template #header>Order Book</template>
    <div class="head"><span>Price</span><span>Quantity</span></div>
    <div v-for="order in sellOrders" :key="order.price" class="row sell">
      <span class="depth" :style="{ width: depthWidth(order, sellOrders) }" />
      <span>{{ order.price }}</span><span>{{ order.quantity }}</span>
    </div>
    <div class="last">{{ lastPrice }}</div>
    <div v-for="order in buyOrders" :key="order.price" class="row buy">
      <span class="depth" :style="{ width: depthWidth(order, buyOrders) }" />
      <span>{{ order.price }}</span><span>{{ order.quantity }}</span>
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
