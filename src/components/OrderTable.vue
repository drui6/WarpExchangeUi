<!-- 订单卡片：活动订单 2 秒轮询并支持撤单，历史订单页签待后端接口 -->
<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { ElMessage } from 'element-plus'
import http from '@/api/http'
import type { OrderView } from '@/types'
const activeTab = ref('active')
const orders = ref<OrderView[]>([])
let timer: number | undefined
async function refresh() {
  const { data } = await http.get('/orders')
  orders.value = data
}
async function cancel(orderId: number) {
  await http.post(`/orders/${orderId}/cancel`)
  ElMessage.success('撤单已受理')
  setTimeout(refresh, 500)
}
onMounted(() => {
  refresh()
  timer = window.setInterval(refresh, 2000)
})
onUnmounted(() => clearInterval(timer))
</script>
<template>
  <el-card>
    <el-tabs v-model="activeTab">
      <el-tab-pane label="Active Orders" name="active">
        <el-table :data="orders" size="small">
          <el-table-column label="Direction">
            <template #default="{ row }">
              <span :class="row.direction === 'BUY' ? 'buy' : 'sell'">{{ row.direction }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="price" label="Price" align="right" />
          <el-table-column prop="quantity" label="Quantity" align="right" />
          <el-table-column prop="unfilledQuantity" label="Unfilled" align="right" />
          <el-table-column label="">
            <template #default="{ row }">
              <el-button link type="primary" @click="cancel(row.orderId)">Cancel</el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-tab-pane>
      <el-tab-pane label="History Orders" name="history">
        待后端补历史订单接口
      </el-tab-pane>
    </el-tabs>
  </el-card>
</template>
<style scoped>
.buy { color: #67c23a; }
.sell { color: #f56c6c; }
</style>
