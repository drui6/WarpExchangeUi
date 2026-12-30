<!-- 最近成交卡片：展示快照里最新 50 笔成交，新的在前 -->
<script setup lang="ts">
// Vue 计算属性
import { computed } from 'vue'
// 行情状态 store
import { useMarketStore } from '@/stores/market'
// 初始化行情状态 store
const market = useMarketStore()
/** 快照最多带 50 笔，卡片只显示最新的 10 笔。 */
const ticks = computed(() => (market.snapshot?.ticks ?? []).slice(0, 10))
// 把时间戳格式化为时分秒
function time(createdAt: number) {
  // 按 24 小时制显示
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
