<!-- 资产卡片：2 秒轮询当前用户资产 -->
<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import http from '@/api/http'
import type { AssetView } from '@/types'
const assets = ref<AssetView[]>([])
let timer: number | undefined
async function refresh() {
  const { data } = await http.get('/assets')
  assets.value = data
}
/** 金额显示保留两位小数，千分位分隔。 */
function format(value: string) {
  return Number(value).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })
}
onMounted(() => {
  refresh()
  timer = window.setInterval(refresh, 2000)
})
onUnmounted(() => clearInterval(timer))
</script>
<template>
  <el-card>
    <template #header>Balance</template>
    <el-table :data="assets" size="small" class="balance-table">
      <el-table-column prop="type" label="Asset" width="60" />
      <el-table-column label="Available" align="right">
        <template #default="{ row }">{{ format(row.available) }}</template>
      </el-table-column>
      <el-table-column label="Frozen" align="right">
        <template #default="{ row }">{{ format(row.frozen) }}</template>
      </el-table-column>
    </el-table>
  </el-card>
</template>
<style scoped>
.balance-table :deep(.cell) {
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
</style>
