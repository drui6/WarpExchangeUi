// Vite 配置：Vue 插件、开发代理与构建输出
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  server: {
    port: 5173,
    proxy: {
      // 开发环境把 /api 转发给 API 进程 8081，避免浏览器跨域
      '/api': {
        target: 'http://localhost:8081',
        changeOrigin: true,
        // 去掉浏览器带来的 Origin，避免后端 CORS 白名单拦截开发端口
        configure: (proxy) => {
          proxy.on('proxyReq', (proxyReq) => {
            proxyReq.removeHeader('origin')
          })
        }
      }
    }
  },
  build: {
    // 拆出三方库独立 chunk，避免单文件过大并利于浏览器缓存
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        manualChunks: {
          vue: ['vue', 'vue-router', 'pinia', 'axios'],
          'element-plus': ['element-plus']
        }
      }
    }
  }
})
