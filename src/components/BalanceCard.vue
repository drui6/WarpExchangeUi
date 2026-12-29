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
onMounted(() => {
  refresh()
  timer = window.setInterval(refresh, 2000)
})
onUnmounted(() => clearInterval(timer))
</script>
<template>
  <el-card>
    <template #header>Balance</template>
    <el-table :data="assets" size="small">
      <el-table-column prop="type" label="Asset" />
      <el-table-column prop="available" label="Available" align="right" />
      <el-table-column prop="frozen" label="Frozen" align="right" />
    </el-table>
  </el-card>
</template>
