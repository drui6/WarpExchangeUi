<!-- 最近成交卡片：展示快照里最新 50 笔成交，新的在前 -->
<script setup lang="ts">
import { computed } from 'vue'
import { useMarketStore } from '@/stores/market'
const market = useMarketStore()
/** 快照最多带 50 笔，卡片只显示最新的 10 笔。 */
const ticks = computed(() => (market.snapshot?.ticks ?? []).slice(0, 10))
function time(createdAt: number) {
  return new Date(createdAt).toLocaleTimeString('zh-CN', { hour12: false })
}
</script>
<template>
  <el-card>
    <template #header>Recent Ticks</template>
    <div v-for="(tick, i) in ticks" :key="i" class="row">
      <span>{{ time(tick.createdAt) }}</span>
      <span class="price">{{ tick.price }}</span>
      <span>{{ tick.quantity }}</span>
    </div>
    <el-empty v-if="ticks.length === 0" description="暂无成交" :image-size="60" />
  </el-card>
</template>
<style scoped>
.row {
  display: flex; justify-content: space-between;
  padding: 2px 4px; font-variant-numeric: tabular-nums;
}
.price { color: #f56c6c; }
</style>
