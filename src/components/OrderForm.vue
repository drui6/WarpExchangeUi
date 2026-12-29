<!-- 下单卡片：价格默认填最新价，买入/卖出提交限价单 -->
<script setup lang="ts">
import { ref, watch } from 'vue'
import { ElMessage } from 'element-plus'
import http from '@/api/http'
import { useMarketStore } from '@/stores/market'
const market = useMarketStore()
const price = ref('')
const quantity = ref('')
/** 最新价变化且价格框为空时自动填入，方便快速下单。 */
watch(() => market.snapshot?.lastPrice, lastPrice => {
  if (lastPrice && !price.value) {
    price.value = lastPrice
  }
}, { immediate: true })
async function submit(direction: 'BUY' | 'SELL') {
  await http.post('/orders', {
    direction,
    price: Number(price.value),
    quantity: Number(quantity.value)
  })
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
