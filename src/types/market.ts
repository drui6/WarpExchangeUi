// 后端接口与 WebSocket 快照的 TypeScript 类型定义

/** 资产类型 */
export type AssetType = 'USD' | 'BTC'

/** 买卖方向 */
export type Direction = 'BUY' | 'SELL'

/** K 线周期 */
export type KLineInterval = 'SECOND' | 'MINUTE' | 'HOUR' | 'DAY'

/** 资产快照 */
export interface Asset {
  type: AssetType
  available: number
  frozen: number
}

/** 订单视图 */
export interface Order {
  orderId: number
  userId: number
  direction: Direction
  price: number
  quantity: number
  unfilledQuantity: number
  status: string
  createdAt: number
}

/** 盘口 */
export interface OrderBook {
  buyOrders: Order[]
  sellOrders: Order[]
}

/** 单根 K 线：接口与快照里的金额是字符串，比较时用 Number() 转数值 */
export interface KLine {
  startTime: number
  open: string | number
  high: string | number
  low: string | number
  close: string | number
  volume: string | number
  tradeCount: number
}

/** WebSocket 行情快照（格式与旧页面一致） */
export interface MarketSnapshot {
  type: string
  lastPrice: string
  buyOrders: Order[]
  sellOrders: Order[]
  klines: Record<KLineInterval, KLine[]>
}

/** 登录响应 */
export interface LoginResult {
  token: string
  userId: number
  email: string
}

/** 写请求异步受理结果 */
export interface AcceptedResult {
  accepted: boolean
  sequenceId: number
  orderId?: number
}

/** 撤单受理结果 */
export interface CancelResult {
  accepted?: boolean
  sequenceId?: number
  orderId?: number
  cancelled: boolean
}
