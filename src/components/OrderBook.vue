<!-- 盘口组件：上半卖盘（高价在上）、下半买盘（高价在上） -->
<script setup lang="ts">
// Vue 计算属性
import { computed } from 'vue'
// 行情 store
import { useMarketStore } from '@/stores/market'

/** 行情 store */
const market = useMarketStore()

/** 卖盘倒序：最高卖价排在最上面 */
const asks = computed(() => [...market.sellOrders].reverse())
/** 买盘按出价从高到低 */
const bids = computed(() => market.buyOrders)
</script>

<template>
  <el-card class="panel" shadow="never">
    <template #header>
      <span>盘口</span>
    </template>
    <el-table :data="asks" size="small" style="width: 100%" empty-text="暂无卖盘">
      <el-table-column label="卖价" align="right">
        <template #default="{ row }">
          <span class="ask">{{ row.price }}</span>
        </template>
      </el-table-column>
      <el-table-column label="数量" align="right">
        <template #default="{ row }">
          <span class="ask">{{ row.unfilledQuantity }}</span>
        </template>
      </el-table-column>
    </el-table>
    <el-divider class="book-divider" />
    <el-table :data="bids" size="small" style="width: 100%" empty-text="暂无买盘">
      <el-table-column label="买价" align="right">
        <template #default="{ row }">
          <span class="bid">{{ row.price }}</span>
        </template>
      </el-table-column>
      <el-table-column label="数量" align="right">
        <template #default="{ row }">
          <span class="bid">{{ row.unfilledQuantity }}</span>
        </template>
      </el-table-column>
    </el-table>
  </el-card>
</template>

<style scoped>
.book-divider {
  margin: 8px 0;
}
</style>
