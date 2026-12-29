<!-- 订单卡片：活动订单 2 秒轮询并支持撤单，历史订单切到页签时拉取一次，两张表各自分页 -->
<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { ElMessage } from 'element-plus'
import http from '@/api/http'
import type { OrderView } from '@/types'
const activeTab = ref('active')
const orders = ref<OrderView[]>([])
const history = ref<OrderView[]>([])
const activePage = ref(1)
const historyPage = ref(1)
const pageSize = 8
let timer: number | undefined
/** 当前页数据，超出页码时回退到最后一页。 */
function clampPage(page: number, total: number) {
  return Math.min(page, Math.max(1, Math.ceil(total / pageSize)))
}
const pagedOrders = computed(() =>
  orders.value.slice((activePage.value - 1) * pageSize, activePage.value * pageSize))
const pagedHistory = computed(() =>
  history.value.slice((historyPage.value - 1) * pageSize, historyPage.value * pageSize))
async function refresh() {
  const { data } = await http.get('/orders')
  orders.value = data
  activePage.value = clampPage(activePage.value, orders.value.length)
}
async function loadHistory() {
  const { data } = await http.get('/orders/history')
  history.value = data
  historyPage.value = clampPage(historyPage.value, history.value.length)
}
async function cancel(orderId: number) {
  await http.post(`/orders/${orderId}/cancel`)
  ElMessage.success('撤单已受理')
  setTimeout(refresh, 500)
}
/** 切到历史页签时拉一次全部订单。 */
function onTabChange(name: string | number) {
  if (name === 'history') {
    loadHistory()
  }
}
onMounted(() => {
  refresh()
  timer = window.setInterval(refresh, 2000)
})
onUnmounted(() => clearInterval(timer))
</script>
<template>
  <el-card>
    <el-tabs v-model="activeTab" @tab-change="onTabChange">
      <el-tab-pane label="Active Orders" name="active">
        <el-table :data="pagedOrders" size="small">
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
        <el-pagination
          v-model:current-page="activePage"
          class="pager"
          size="small"
          layout="prev, pager, next"
          :page-size="pageSize"
          :total="orders.length"
          hide-on-single-page
        />
      </el-tab-pane>
      <el-tab-pane label="History Orders" name="history">
        <el-table :data="pagedHistory" size="small">
          <el-table-column label="Direction">
            <template #default="{ row }">
              <span :class="row.direction === 'BUY' ? 'buy' : 'sell'">{{ row.direction }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="price" label="Price" align="right" />
          <el-table-column prop="quantity" label="Quantity" align="right" />
          <el-table-column prop="unfilledQuantity" label="Unfilled" align="right" />
          <el-table-column prop="status" label="Status" />
        </el-table>
        <el-pagination
          v-model:current-page="historyPage"
          class="pager"
          size="small"
          layout="prev, pager, next"
          :page-size="pageSize"
          :total="history.length"
          hide-on-single-page
        />
      </el-tab-pane>
    </el-tabs>
  </el-card>
</template>
<style scoped>
.buy { color: #67c23a; }
.sell { color: #f56c6c; }
.row, :deep(.el-table .cell) { white-space: nowrap; }
.pager { justify-content: center; margin-top: 10px; }
</style>
