<!-- 资产卡片：2 秒轮询当前用户资产 -->
<script setup lang="ts">
// Vue 生命周期与响应式引用
import { onMounted, onUnmounted, ref } from 'vue'
// HTTP 客户端
import http from '@/api/http'
// 资产视图类型
import type { AssetView } from '@/types'
// 当前用户资产列表
const assets = ref<AssetView[]>([])
// 轮询定时器句柄
let timer: number | undefined
// 拉取一次资产并更新列表
async function refresh() {
  // 请求当前用户资产接口
  const { data } = await http.get('/assets')
  // 用返回数据刷新表格
  assets.value = data
}
/** 金额显示保留两位小数，千分位分隔。 */
function format(value: string) {
  // 按千分位格式化为两位小数字符串
  return Number(value).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })
}
// 挂载后立即拉取并启动 2 秒轮询
onMounted(() => {
  // 先拉一次资产
  refresh()
  // 每 2 秒刷新一次
  timer = window.setInterval(refresh, 2000)
})
// 卸载时清掉定时器，避免泄漏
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
