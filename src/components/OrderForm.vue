<!-- 下单卡片：价格默认填最新价，买入/卖出提交限价单 -->
<script setup lang="ts">
// Vue 响应式引用与侦听
import { ref, watch } from 'vue'
// Element Plus 全局消息提示
import { ElMessage } from 'element-plus'
// HTTP 客户端
import http from '@/api/http'
// 行情状态 store
import { useMarketStore } from '@/stores/market'
// 初始化行情状态 store
const market = useMarketStore()
// 委托价格输入框
const price = ref('')
// 委托数量输入框
const quantity = ref('')
/** 最新价变化且价格框为空时自动填入，方便快速下单。 */
watch(() => market.snapshot?.lastPrice, lastPrice => {
  // 仅在价格框为空时自动填入
  if (lastPrice && !price.value) {
    // 填入最新价
    price.value = lastPrice
  }
}, { immediate: true })
// 提交限价单：direction 为 BUY 或 SELL
async function submit(direction: 'BUY' | 'SELL') {
  // 调用下单接口
  await http.post('/orders', {
    direction,
    price: Number(price.value),
    quantity: Number(quantity.value)
  })
  // 按方向提示受理成功
  ElMessage.success(direction === 'BUY' ? '买单已受理' : '卖单已受理')
}
</script>
<template>
  <el-card>
    <template #header>Order Form</template>
    <div class="form">
      <label>Price:</label>
      <el-input v-model="price" placeholder="USD" />
      <label>Quantity:</label>
      <el-input v-model="quantity" placeholder="BTC" />
      <div class="buttons">
        <el-button type="success" @click="submit('BUY')">Buy</el-button>
        <el-button type="danger" @click="submit('SELL')">Sell</el-button>
      </div>
    </div>
  </el-card>
</template>
<style scoped>
.form { display: flex; flex-direction: column; gap: 8px; }
.buttons { display: flex; gap: 12px; }
.buttons .el-button { flex: 1; }
</style>
