<!-- K 线图组件：ECharts 蜡烛图，涨绿跌红，无数据时显示提示 -->
<script setup lang="ts">
// Vue 生命周期与侦听
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
// ECharts 全量引入：蜡烛图、提示框等组件开箱即用
import * as echarts from 'echarts'
// 类型：K 线与周期
import type { KLine, KLineInterval } from '@/types/market'

/** 组件属性 */
const props = defineProps<{
  /** 当前周期的 K 线列表（从旧到新） */
  klines: KLine[]
  /** 当前周期，用于格式化时间轴 */
  interval: KLineInterval
}>()

/** 图表容器 DOM */
const chartEl = ref<HTMLDivElement | null>(null)
/** ECharts 实例 */
let chart: echarts.ECharts | null = null
/** 容器尺寸变化监听器 */
let resizeObserver: ResizeObserver | null = null

/**
 * 把时间戳按周期格式化成时间轴标签。
 * @param ts 毫秒时间戳
 * @param interval K 线周期
 * @returns 时间标签
 */
function formatTime(ts: number, interval: KLineInterval): string {
  const d = new Date(ts)
  const pad = (n: number) => String(n).padStart(2, '0')
  const date = `${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
  const time = `${pad(d.getHours())}:${pad(d.getMinutes())}`
  if (interval === 'DAY') return date
  if (interval === 'HOUR') return `${date} ${pad(d.getHours())}:00`
  if (interval === 'MINUTE') return time
  return `${time}:${pad(d.getSeconds())}`
}

/** 根据 props 重绘图表 */
function render() {
  if (!chart) return
  const klines = props.klines
  if (!klines.length) {
    chart.clear()
    chart.setOption({
      graphic: [
        {
          type: 'text',
          left: 'center',
          top: 'middle',
          style: { text: '暂无成交', fill: '#8b949e', fontSize: 14 }
        }
      ]
    })
    return
  }
  // 蜡烛图数据顺序：开、收、低、高
  const values = klines.map((k) => [
    Number(k.open),
    Number(k.close),
    Number(k.low),
    Number(k.high)
  ])
  chart.setOption(
    {
      backgroundColor: 'transparent',
      grid: { left: 64, right: 16, top: 16, bottom: 28 },
      xAxis: {
        type: 'category',
        data: klines.map((k) => formatTime(k.startTime, props.interval)),
        axisLine: { lineStyle: { color: '#30363d' } },
        axisLabel: { color: '#8b949e', fontSize: 10 },
        boundaryGap: true
      },
      yAxis: {
        scale: true,
        splitLine: { lineStyle: { color: '#21262d' } },
        axisLabel: { color: '#8b949e', fontSize: 10 }
      },
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'cross' },
        backgroundColor: '#161b22',
        borderColor: '#30363d',
        textStyle: { color: '#e6edf3' },
        formatter: (params: unknown) => {
          const list = params as Array<{ dataIndex: number }>
          const index = list[0]?.dataIndex ?? 0
          const k = klines[index]
          if (!k) return ''
          return [
            `时间：${formatTime(k.startTime, props.interval)}`,
            `开：${k.open}　高：${k.high}`,
            `低：${k.low}　收：${k.close}`,
            `量：${k.volume}　笔数：${k.tradeCount}`
          ].join('<br/>')
        }
      },
      series: [
        {
          type: 'candlestick',
          data: values,
          itemStyle: {
            color: '#3fb950',
            color0: '#f85149',
            borderColor: '#3fb950',
            borderColor0: '#f85149'
          }
        }
      ]
    },
    true
  )
}

/** 容器或窗口尺寸变化时重算图表尺寸 */
function handleResize() {
  chart?.resize()
}

onMounted(() => {
  if (!chartEl.value) return
  chart = echarts.init(chartEl.value)
  render()
  window.addEventListener('resize', handleResize)
  resizeObserver = new ResizeObserver(handleResize)
  resizeObserver.observe(chartEl.value)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize)
  resizeObserver?.disconnect()
  resizeObserver = null
  chart?.dispose()
  chart = null
})

// 快照或周期变化时重绘
watch([() => props.klines, () => props.interval], render, { deep: true })
</script>

<template>
  <div ref="chartEl" class="kline-chart"></div>
</template>

<style scoped>
.kline-chart {
  width: 100%;
  height: 240px;
}
</style>
