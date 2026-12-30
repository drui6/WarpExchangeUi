// 应用入口：挂载 Pinia、路由与 Element Plus
import { createApp } from 'vue'
// Pinia 状态管理
import { createPinia } from 'pinia'
// Element Plus 组件库
import ElementPlus from 'element-plus'
// Element Plus 样式
import 'element-plus/dist/index.css'
// Element Plus 暗黑主题变量：配合 index.html 上 html.dark 生效
import 'element-plus/theme-chalk/dark/css-vars.css'
// 根组件
import App from './App.vue'
// 路由实例
import router from './router'
// 创建应用实例
const app = createApp(App)
// 安装 Pinia
app.use(createPinia())
// 安装路由
app.use(router)
// 安装 Element Plus
app.use(ElementPlus)
// 挂载到 index.html 的 #app 节点
app.mount('#app')
