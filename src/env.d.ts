/// <reference types="vite/client" />

// 让 TypeScript 识别 .vue 单文件组件
declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  // 声明 .vue 文件的默认导出为 Vue 组件
  const component: DefineComponent<Record<string, unknown>, Record<string, unknown>, unknown>
  // 导出组件类型
  export default component
}
