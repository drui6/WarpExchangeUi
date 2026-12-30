/** 订单视图，与后端 OrderView 对应，金额是字符串防精度丢失。 */
export interface OrderView {
  // 订单 ID
  orderId: number
  // 用户 ID
  userId: number
  // 买卖方向
  direction: 'BUY' | 'SELL'
  // 委托价格（字符串防精度丢失）
  price: string
  // 委托数量（字符串防精度丢失）
  quantity: string
  // 未成交数量（字符串防精度丢失）
  unfilledQuantity: string
  // 订单状态
  status: string
  // 创建时间戳（毫秒）
  createdAt: number
}

/** 资产视图。 */
export interface AssetView {
  // 资产类型
  type: 'USD' | 'BTC'
  // 可用余额（字符串防精度丢失）
  available: string
  // 冻结余额（字符串防精度丢失）
  frozen: string
}

/** K 线一根。 */
export interface KLineView {
  // K 线起始时间戳（毫秒）
  startTime: number
  // 开盘价（字符串防精度丢失）
  open: string
  // 最高价（字符串防精度丢失）
  high: string
  // 最低价（字符串防精度丢失）
  low: string
  // 收盘价（字符串防精度丢失）
  close: string
  // 成交量（字符串防精度丢失）
  volume: string
  // 成交笔数
  tradeCount: number
}

/** 最近成交一笔。 */
export interface TickView {
  // 成交价（字符串防精度丢失）
  price: string
  // 成交量（字符串防精度丢失）
  quantity: string
  // 成交时间戳（毫秒）
  createdAt: number
}

/** 行情快照，WebSocket 推送的完整一帧。 */
export interface MarketSnapshot {
  // 消息类型
  type: string
  // 最新成交价（字符串防精度丢失）
  lastPrice: string
  // 买盘活动订单
  buyOrders: OrderView[]
  // 卖盘活动订单
  sellOrders: OrderView[]
  // 各周期 K 线，key 为周期名
  klines: Record<string, KLineView[]>
  // 最近成交列表
  ticks: TickView[]
}
