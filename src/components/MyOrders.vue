<!-- 我的活动订单组件：表格展示并可撤单 -->
<script setup lang="ts">
// Element Plus 消息提示
import { ElMessage } from 'element-plus'
// HTTP 客户端与用户 store
import { http } from '@/api/http'
import { useUserStore } from '@/stores/user'
import type { CancelResult } from '@/types/market'

/** 用户 store */
const user = useUserStore()

/**
 * 撤单：按订单号撤销自己的活动订单（异步受理）。
 * @param orderId 订单号
 */
async function cancelOrder(orderId: number) {
  try {
    const { data } = await http.post<CancelResult>(`/orders/${orderId}/cancel`)
    if (data.cancelled) {
      ElMessage.success('撤单已受理')
    } else {
      ElMessage.warning('撤单失败：订单不存在或已成交')
    }
    await user.refreshAccount()
  } catch (e) {
    ElMessage.error('撤单失败：' + (e as Error).message)
  }
}
</script>

<template>
  <el-table :data="user.orders" size="small" style="width: 100%">
    <el-table-column prop="orderId" label="单号" width="70" />
    <el-table-column label="方向" width="70">
      <template #default="{ row }">
        <el-tag :type="row.direction === 'BUY' ? 'success' : 'danger'" size="small">
          {{ row.direction }}
        </el-tag>
      </template>
    </el-table-column>
    <el-table-column prop="price" label="价格" align="right" />
    <el-table-column prop="unfilledQuantity" label="未成交" align="right" />
    <el-table-column label="操作" width="80" align="right">
      <template #default="{ row }">
        <el-button size="small" @click="cancelOrder(row.orderId)">撤单</el-button>
      </template>
    </el-table-column>
  </el-table>
</template>
