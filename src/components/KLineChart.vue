<!-- K 线卡片：ECharts 蜡烛图，周期可切换，行情快照变化即重绘 -->
<script setup lang="ts">
// Vue 生命周期、响应式引用与侦听
import { onMounted, onUnmounted, ref, watch } from 'vue'
// ECharts 图表库
import * as echarts from 'echarts'
// 行情状态 store
import { useMarketStore } from '@/stores/market'
// 初始化行情状态 store
const market = useMarketStore()
// 图表容器 DOM 引用
const chartEl = ref<HTMLDivElement>()
// 当前选中的 K 线周期，默认分钟
const interval = ref('MINUTE')
// ECharts 实例句柄
let chart: echarts.ECharts | undefined
/** 把快照里当前周期的 K 线画成蜡烛图。 */
function render() {
  // 图表尚未初始化时直接返回
  if (!chart) return
  // 取快照中当前周期的 K 线，缺失时为空数组
  const klines = market.snapshot?.klines[interval.value] ?? []
  // 重绘图表配置
  chart.setOption({
    animation: false,
    grid: { left: 10, right: 70, top: 20, bottom: 30, containLabel: false },
    xAxis: {
      type: 'category',
      data: klines.map(k => new Date(k.startTime).toLocaleTimeString('zh-CN', { hour12: false })),
      axisLabel: { hideOverlap: true, color: '#a3a6ad' },
      axisLine: { lineStyle: { color: '#4c4d4f' } }
    },
    yAxis: {
      type: 'value', scale: true, position: 'right',
      axisLabel: { color: '#a3a6ad' },
      splitLine: { lineStyle: { color: '#363637' } }
    },
    series: [{
      type: 'candlestick',
      // ECharts 蜡烛图数据顺序固定为 [开, 收, 低, 高]
      data: klines.map(k => [Number(k.open), Number(k.close), Number(k.low), Number(k.high)]),
      itemStyle: {
        color: '#67c23a', color0: '#f56c6c',
        borderColor: '#67c23a', borderColor0: '#f56c6c'
      }
    }],
    tooltip: {
      trigger: 'axis',
      backgroundColor: '#1d1e1f',
      borderColor: '#4c4d4f',
      textStyle: { color: '#e5eaf3' }
    }
  })
}
// 挂载后初始化图表并渲染
onMounted(() => {
  // 在容器上创建 ECharts 实例
  chart = echarts.init(chartEl.value!)
  // 首次渲染 K 线
  render()
  // 窗口尺寸变化时自适应重绘
  window.addEventListener('resize', () => chart?.resize())
})
// 卸载时销毁图表实例
onUnmounted(() => chart?.dispose())
// 行情快照变化即重绘
watch(() => market.snapshot, render)
// 切换周期时重绘
watch(interval, render)
</script>
<template>
  <el-card>
    <template #header>
      <div class="head">
        <span>Chart</span>
        <el-radio-group v-model="interval" size="small">
          <el-radio-button value="SECOND">秒</el-radio-button>
          <el-radio-button value="MINUTE">分</el-radio-button>
          <el-radio-button value="HOUR">时</el-radio-button>
          <el-radio-button value="DAY">日</el-radio-button>
        </el-radio-group>
      </div>
    </template>
    <div ref="chartEl" class="chart" />
  </el-card>
</template>
<style scoped>
.head { display: flex; justify-content: space-between; align-items: center; }
.chart { height: 380px; }
</style>
