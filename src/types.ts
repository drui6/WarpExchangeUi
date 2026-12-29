/** 订单视图，与后端 OrderView 对应，金额是字符串防精度丢失。 */
export interface OrderView {
  orderId: number
  userId: number
  direction: 'BUY' | 'SELL'
  price: string
  quantity: string
  unfilledQuantity: string
  status: string
  createdAt: number
}

/** 资产视图。 */
export interface AssetView {
  type: 'USD' | 'BTC'
  available: string
  frozen: string
}

/** K 线一根。 */
export interface KLineView {
  startTime: number
  open: string
  high: string
  low: string
  close: string
  volume: string
  tradeCount: number
}

/** 最近成交一笔。 */
export interface TickView {
  price: string
  quantity: string
  createdAt: number
}

/** 行情快照，WebSocket 推送的完整一帧。 */
export interface MarketSnapshot {
  type: string
  lastPrice: string
  buyOrders: OrderView[]
  sellOrders: OrderView[]
  klines: Record<string, KLineView[]>
  ticks: TickView[]
}
