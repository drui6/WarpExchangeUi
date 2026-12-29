<!-- 下单表单组件：限价价格与数量，买入/卖出按钮 -->
<script setup lang="ts">
// Vue 响应式与 Element Plus 消息提示
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
// HTTP 客户端与用户 store
import { http } from '@/api/http'
import { useUserStore } from '@/stores/user'
import type { AcceptedResult, Direction } from '@/types/market'

/** 用户 store */
const user = useUserStore()
/** 限价价格 */
const price = ref<number | undefined>(undefined)
/** 下单数量 */
const quantity = ref<number | undefined>(undefined)
/** 请求进行中 */
const submitting = ref(false)

/**
 * 提交限价单：API 只做异步受理，成交与挂单结果由轮询和行情推送呈现。
 * @param direction 买卖方向
 */
async function placeOrder(direction: Direction) {
  if (!price.value || price.value <= 0) {
    ElMessage.warning('价格必须大于 0')
    return
  }
  if (!quantity.value || quantity.value <= 0) {
    ElMessage.warning('数量必须大于 0')
    return
  }
  submitting.value = true
  try {
    await http.post<AcceptedResult>('/orders', {
      direction,
      price: price.value,
      quantity: quantity.value
    })
    ElMessage.success('下单已受理，等待引擎处理')
    await user.refreshAccount()
  } catch (e) {
    ElMessage.error('下单失败：' + (e as Error).message)
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <el-form label-position="top" @submit.prevent>
    <el-form-item label="价格 (USD)">
      <el-input-number
        v-model="price"
        :min="0"
        :step="100"
        controls-position="right"
        style="width: 100%"
      />
    </el-form-item>
    <el-form-item label="数量 (BTC)">
      <el-input-number
        v-model="quantity"
        :min="0"
        :step="0.1"
        :precision="4"
        controls-position="right"
        style="width: 100%"
      />
    </el-form-item>
    <div class="order-actions">
      <el-button type="success" :loading="submitting" @click="placeOrder('BUY')">买入</el-button>
      <el-button type="danger" :loading="submitting" @click="placeOrder('SELL')">卖出</el-button>
    </div>
  </el-form>
</template>

<style scoped>
.order-actions {
  display: flex;
  gap: 8px;
}

.order-actions .el-button {
  flex: 1;
}
</style>
