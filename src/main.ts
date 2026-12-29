// 应用入口：挂载 Pinia、路由与 Element Plus
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
// Element Plus 暗黑主题变量：配合 index.html 上 html.dark 生效
import 'element-plus/theme-chalk/dark/css-vars.css'
import App from './App.vue'
import router from './router'
const app = createApp(App)
app.use(createPinia())
app.use(router)
app.use(ElementPlus)
app.mount('#app')
