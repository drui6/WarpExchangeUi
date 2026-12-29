<!-- 资产表格组件：展示 USD / BTC 的可用与冻结 -->
<script setup lang="ts">
// 用户 store：资产数据
import { useUserStore } from '@/stores/user'

/** 用户 store */
const user = useUserStore()
</script>

<template>
  <el-table :data="user.assets" size="small" style="width: 100%">
    <el-table-column prop="type" label="资产" />
    <el-table-column prop="available" label="可用" align="right" />
    <el-table-column prop="frozen" label="冻结" align="right" />
  </el-table>
</template>
