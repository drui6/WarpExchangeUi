// 行情状态：WebSocket 连接与快照，全页面共享
import { defineStore } from 'pinia'
// Vue 响应式引用
import { ref } from 'vue'
// 行情快照类型
import type { MarketSnapshot } from '@/types'
/**
 * 行情状态：WebSocket 连 push 进程，收到快照整帧替换。
 * 断线 3 秒自动重连。组件只读 snapshot，不自己连 socket。
 */
export const useMarketStore = defineStore('market', () => {
  // 最新一帧行情快照，未连接时为 null
  const snapshot = ref<MarketSnapshot | null>(null)
  // WebSocket 是否已连接
  const connected = ref(false)
  // WebSocket 连接句柄
  let ws: WebSocket | null = null
  // 建立行情 WebSocket 连接
  function connect() {
    // 连 push 进程的行情推送地址
    ws = new WebSocket('ws://localhost:8084/ws/market')
    // 连接建立后标记已连接
    ws.onopen = () => { connected.value = true }
    // 收到消息整帧替换快照
    ws.onmessage = event => { snapshot.value = JSON.parse(event.data) }
    // 连接关闭后标记断开并安排重连
    ws.onclose = () => {
      // 标记为未连接
      connected.value = false
      // 3 秒后自动重连
      setTimeout(connect, 3000)
    }
    // 出错时主动关闭，走重连逻辑
    ws.onerror = () => ws?.close()
  }
  // 暴露给组件使用的状态与方法
  return { snapshot, connected, connect }
})
