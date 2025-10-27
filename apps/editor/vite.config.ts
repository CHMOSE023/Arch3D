import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(),],
  build: {
    // ----------------------------------------------------
    // 关键修正：禁用 Vite 在构建前清理输出目录的功能！
    // 这样 tsup 生成的 .d.mts 文件就不会被删除。
    // ----------------------------------------------------
    emptyOutDir: false,
  },
  // ------------------------------------
  // 新增/修改 server 配置
  // ------------------------------------
  server: {
    // 监听所有网络接口，允许局域网访问
    host: '0.0.0.0',
    // 设置端口号
    port: 7777,
    // 确保 Monorepo 软链接工作所需的配置（如果您在 apps/editor 中）
    fs: {
      allow: ['..', '../..'],
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'), // 👈 把 @ 指向 src 目录
    },
  },
})