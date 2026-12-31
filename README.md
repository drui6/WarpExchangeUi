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
- `src/stores/auth.ts`：登录态（token/email 持久化、登录注册退出）
- `src/stores/market.ts`：WebSocket 行情快照、断线 3 秒重连
- `src/components/`：BalanceCard（资产）、OrderForm（下单）、OrderTable（活动/历史订单与撤单）、KLineChart（K 线）、OrderBook（盘口）、RecentTicks（最近成交）
- `src/App.vue`：顶栏 + 登录卡 + 三栏布局
- `src/router/index.ts`：路由实例（hash 模式，当前空路由占位）

## 文档

启动、页面操作、构建部署与故障排查见 [docs/操作文档.md](docs/操作文档.md)。
