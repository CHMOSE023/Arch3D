// Arch3D/apps/sdk/vite.config.ts 
import { defineConfig } from "vite"
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import * as path from 'path';

export default defineConfig({
    plugins: [react(), tailwindcss()],
    build: {
        // 启用库模式
        lib: {
            entry: path.resolve(__dirname, 'src/index.ts'),
            name: 'Arch3DSdk',
            fileName: (format) => `arch3d-sdk.${format}.js`,
        },
        rollupOptions: {
            // 确保外部化处理那些你不想打包进库的依赖
            external: [
                'react',
                'react-dom',
                'three',
                'cesium',
                '@react-three/fiber'
            ],
            output: {
                // 在 UMD/IIFE 构建模式下为这些外部化的依赖提供一个全局变量
                globals: {
                    react: 'React',
                    'react-dom': 'ReactDOM',
                    three: 'THREE',
                },
            },
        },
    },
    server: {
        fs: {
            allow: ['../..'], // 允许访问 Monorepo 根目录
        },
    },
});