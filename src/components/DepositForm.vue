<!-- 充值表单组件：选择资产类型与金额，调用充值接口（异步受理） -->
<script setup lang="ts">
// Vue 响应式与 Element Plus 消息提示
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
// HTTP 客户端与用户 store
import { http } from '@/api/http'
import { useUserStore } from '@/stores/user'
import type { AssetType } from '@/types/market'

/** 用户 store */
const user = useUserStore()
/** 充值资产类型 */
const assetType = ref<AssetType>('USD')
/** 充值金额 */
const amount = ref<number | undefined>(undefined)
/** 请求进行中 */
const submitting = ref(false)

/** 提交充值：金额必须大于 0 */
async function handleDeposit() {
  if (!amount.value || amount.value <= 0) {
    ElMessage.warning('充值金额必须大于 0')
    return
  }
  submitting.value = true
  try {
    await http.post('/deposit', { assetType: assetType.value, amount: amount.value })
    ElMessage.success('充值已受理，等待引擎处理')
    amount.value = undefined
    await user.refreshAccount()
  } catch (e) {
    ElMessage.error('充值失败：' + (e as Error).message)
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <div class="deposit-form">
    <el-select v-model="assetType" style="width: 100px">
      <el-option label="USD" value="USD" />
      <el-option label="BTC" value="BTC" />
    </el-select>
    <el-input-number
      v-model="amount"
      :min="0"
      :step="1"
      placeholder="金额"
      controls-position="right"
      style="width: 150px"
    />
    <el-button type="primary" :loading="submitting" @click="handleDeposit">充值</el-button>
  </div>
</template>

<style scoped>
.deposit-form {
  display: flex;
  gap: 8px;
  align-items: center;
  flex-wrap: wrap;
}
</style>
