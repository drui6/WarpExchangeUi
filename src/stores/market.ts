// 行情状态：WebSocket 连接与快照，全页面共享
import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { MarketSnapshot } from '@/types'
/**
 * 行情状态：WebSocket 连 push 进程，收到快照整帧替换。
 * 断线 3 秒自动重连。组件只读 snapshot，不自己连 socket。
 */
export const useMarketStore = defineStore('market', () => {
  const snapshot = ref<MarketSnapshot | null>(null)
  const connected = ref(false)
  let ws: WebSocket | null = null
  function connect() {
    ws = new WebSocket('ws://localhost:8084/ws/market')
    ws.onopen = () => { connected.value = true }
    ws.onmessage = event => { snapshot.value = JSON.parse(event.data) }
    ws.onclose = () => {
      connected.value = false
      setTimeout(connect, 3000)
    }
    ws.onerror = () => ws?.close()
  }
  return { snapshot, connected, connect }
})
