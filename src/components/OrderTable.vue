<!-- 订单卡片：活动订单 2 秒轮询并支持撤单，历史订单切到页签时拉取一次，两张表各自分页 -->
<script setup lang="ts">
// Vue 计算属性、生命周期与响应式引用
import { computed, onMounted, onUnmounted, ref } from 'vue'
// Element Plus 全局消息提示
import { ElMessage } from 'element-plus'
// HTTP 客户端
import http from '@/api/http'
// 订单视图类型
import type { OrderView } from '@/types'
// 当前页签：active 活动订单 / history 历史订单
const activeTab = ref('active')
// 活动订单列表
const orders = ref<OrderView[]>([])
// 历史订单列表
const history = ref<OrderView[]>([])
// 活动订单当前页码
const activePage = ref(1)
// 历史订单当前页码
const historyPage = ref(1)
// 每页条数
const pageSize = 8
// 活动订单轮询定时器句柄
let timer: number | undefined
/** 当前页数据，超出页码时回退到最后一页。 */
function clampPage(page: number, total: number) {
  // 页码不超过总页数且不小于 1
  return Math.min(page, Math.max(1, Math.ceil(total / pageSize)))
}
// 活动订单当前页切片
const pagedOrders = computed(() =>
  orders.value.slice((activePage.value - 1) * pageSize, activePage.value * pageSize))
// 历史订单当前页切片
const pagedHistory = computed(() =>
  history.value.slice((historyPage.value - 1) * pageSize, historyPage.value * pageSize))
// 拉取活动订单并校正页码
async function refresh() {
  // 请求活动订单接口
  const { data } = await http.get('/orders')
  // 更新活动订单列表
  orders.value = data
  // 列表变短时页码回退到最后一页
  activePage.value = clampPage(activePage.value, orders.value.length)
}
// 拉取历史订单并校正页码
async function loadHistory() {
  // 请求历史订单接口
  const { data } = await http.get('/orders/history')
  // 更新历史订单列表
  history.value = data
  // 列表变短时页码回退到最后一页
  historyPage.value = clampPage(historyPage.value, history.value.length)
}
// 撤销指定订单
async function cancel(orderId: number) {
  // 调用撤单接口
  await http.post(`/orders/${orderId}/cancel`)
  // 提示撤单已受理
  ElMessage.success('撤单已受理')
  // 稍等 500 毫秒再刷新，等后端状态落定
  setTimeout(refresh, 500)
}
/** 切到历史页签时拉一次全部订单。 */
function onTabChange(name: string | number) {
  // 切到历史页签才拉取一次
  if (name === 'history') {
    // 加载历史订单
    loadHistory()
  }
}
// 挂载后立即拉取并启动 2 秒轮询
onMounted(() => {
  // 先拉一次活动订单
  refresh()
  // 每 2 秒刷新活动订单
  timer = window.setInterval(refresh, 2000)
})
// 卸载时清掉定时器，避免泄漏
onUnmounted(() => clearInterval(timer))
</script>
<template>
  <el-card>
    <el-tabs v-model="activeTab" @tab-change="onTabChange">
      <!-- 活动订单：2 秒轮询，可撤单 -->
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
      <!-- 历史订单：切到页签时拉取一次 -->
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
