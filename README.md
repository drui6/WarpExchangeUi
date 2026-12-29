# WarpExchangeUi

WarpExchange 的前端项目，Vue 3 + TypeScript + Vite + Element Plus + ECharts + Pinia + Vue Router + Axios。

## 开发

```bash
npm install
npm run dev
```

开发服务器默认 `http://localhost:5173`，`/api` 通过 Vite 代理转发到 `http://localhost:8081`，无需处理跨域。
行情 WebSocket 直连 `ws://localhost:8084/ws/market`，消息格式与旧页面一致。

## 构建

```bash
npm run build
```

产物在 `dist/`，可整体拷到 `WarpExchange/ui/src/main/resources/static/` 由 UI 进程（8080）托管，
或单独用 Nginx 托管（路由使用 hash 模式，无需额外回退配置）。

## 目录结构

- `src/api/http.ts`：Axios 实例，自动带 token，统一错误信息
- `src/stores/user.ts`：登录态、资产、活动订单
- `src/stores/market.ts`：WebSocket 行情快照、盘口、K 线周期
- `src/components/`：LoginForm、AccountPanel、AssetTable、DepositForm、OrderForm、MyOrders、OrderBook、MarketPanel、KLineChart
- `src/views/`：TradeView（交易页）、LoginView（登录页）
