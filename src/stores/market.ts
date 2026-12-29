// 行情状态：WebSocket 快照、盘口、K 线周期切换
import { defineStore } from 'pinia'
import type { KLineInterval, MarketSnapshot, Order } from '@/types/market'

/** 行情推送地址（与旧页面一致，直连 push 进程 8084） */
const WS_URL = 'ws://localhost:8084/ws/market'

/** WebSocket 实例与重连定时器放在模块级，不放进响应式 state */
let socket: WebSocket | null = null
let reconnectTimer: number | null = null

/** 行情 store */
export const useMarketStore = defineStore('market', {
  state: () => ({
    /** 最近一次收到的全量快照 */
    snapshot: null as MarketSnapshot | null,
    /** 当前 K 线周期 */
    interval: 'MINUTE' as KLineInterval,
    /** WebSocket 是否已连接 */
    connected: false
  }),
  getters: {
    /** 最新成交价，没有成交或没快照时显示 - */
    lastPrice: (state) => state.snapshot?.lastPrice || '-',
    /** 买盘（出价高、时间早的在前） */
    buyOrders: (state): Order[] => state.snapshot?.buyOrders ?? [],
    /** 卖盘（要价低、时间早的在前） */
    sellOrders: (state): Order[] => state.snapshot?.sellOrders ?? [],
    /** 当前周期的 K 线：快照里四个周期都有，切换周期直接本地重绘 */
    klines: (state) => state.snapshot?.klines?.[state.interval] ?? []
  },
  actions: {
    /** 建立行情 WebSocket 长连接，断线 3 秒后自动重连（重复调用不会建多条连接） */
    connect() {
      if (socket && (socket.readyState === WebSocket.OPEN || socket.readyState === WebSocket.CONNECTING)) {
        return
      }
      if (reconnectTimer !== null) {
        window.clearTimeout(reconnectTimer)
        reconnectTimer = null
      }
      const ws = new WebSocket(WS_URL)
      socket = ws
      ws.onopen = () => {
        this.connected = true
      }
      ws.onmessage = (event) => {
        try {
          this.snapshot = JSON.parse(event.data) as MarketSnapshot
        } catch {
          // 非法消息直接忽略
        }
      }
      ws.onclose = () => {
        this.connected = false
        if (socket === ws) {
          socket = null
        }
        reconnectTimer = window.setTimeout(() => {
          reconnectTimer = null
          this.connect()
        }, 3000)
      }
      ws.onerror = () => {
        ws.close()
      }
    },
    /** 切换 K 线周期 */
    setInterval(interval: KLineInterval) {
      this.interval = interval
    }
  }
})
