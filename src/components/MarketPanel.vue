<!-- 行情面板组件：最新价、周期切换与 K 线图 -->
<script setup lang="ts">
// Element Plus 下拉选择与 K 线组件、行情 store
import { useMarketStore } from '@/stores/market'
import KLineChart from '@/components/KLineChart.vue'
import type { KLineInterval } from '@/types/market'

/** 行情 store */
const market = useMarketStore()

/** 可选周期 */
const intervals: KLineInterval[] = ['SECOND', 'MINUTE', 'HOUR', 'DAY']
</script>

<template>
  <el-card class="panel" shadow="never">
    <template #header>
      <span>行情</span>
    </template>
    <div class="market-head">
      <div>
        <div class="label">最新价</div>
        <div class="last-price">{{ market.lastPrice }}</div>
      </div>
      <div class="interval-switch">
        <span class="label">周期</span>
        <el-select
          :model-value="market.interval"
          size="small"
          style="width: 110px"
          @update:model-value="market.setInterval($event as KLineInterval)"
        >
          <el-option v-for="item in intervals" :key="item" :label="item" :value="item" />
        </el-select>
      </div>
    </div>
    <KLineChart :klines="market.klines" :interval="market.interval" />
  </el-card>
</template>

<style scoped>
.market-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 8px;
}

.label {
  font-size: 12px;
  color: #8b949e;
  margin-bottom: 4px;
}

.interval-switch {
  display: flex;
  align-items: center;
  gap: 8px;
}

.interval-switch .label {
  margin-bottom: 0;
}
</style>
