import { defineConfig, PluginOption } from "vite";
import path from "path";
import dts from "vite-plugin-dts";
import copy from 'rollup-plugin-copy'; // 使用 rollup 官方 copy 插件

export default defineConfig({
    build: {
        // 启用库模式
        lib: {
            entry: path.resolve(__dirname, "lib/index.ts"),
            name: "Arch3D",
            fileName: (format) => `arch3d.${format}.js`,
            formats: ["es", "umd"],
        },
        outDir: "dist",
        sourcemap: false,
        chunkSizeWarningLimit: 1024 * 6, // chunk 警告大小
        rollupOptions: {
            plugins: [
                copy({
                    targets: [
                        { src: 'types/*', dest: 'dist/types' }, // 把 d.ts 复制到 dist
                    ],
                    hook: 'writeBundle',
                }),
            ],
        },
    },
    plugins: [
        dts({
            tsconfigPath: "./tsconfig.json",
            outDir: "types", // ✅ 类型文件输出到 types
            insertTypesEntry: true,
            rollupTypes: false,
            include: ["lib"] // 只处理 lib 下的 TS
        })
    ],
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "./lib"),
        },
        extensions: [".mjs", ".js", ".ts", ".jsx", ".tsx", ".json"],
    },
    server: {
        fs: {
            allow: ["../.."], // 允许访问 Monorepo 根目录
        },
    },
});