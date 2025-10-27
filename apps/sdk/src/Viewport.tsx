import React, { useRef, useEffect } from 'react';
// 您可能需要导入 Three.js 或 Cesium 相关库的类型或实例
// import * as THREE from 'three';
// import * as Cesium from 'cesium';

// 定义 Viewport 组件的 Props 接口
interface ViewportProps {
    /**
     * 视口宽度，默认为 '100%'
     */
    width?: string;
    /**
     * 视口高度，默认为 '100%'
     */
    height?: string;
    /**
     * 自定义背景颜色，默认为 #333
     */
    backgroundColor?: string;
    /**
     * 是否显示调试信息
     */
    showDebugInfo?: boolean;
}

export const Viewport: React.FC<ViewportProps> = ({
    width = '100%',
    height = '100%',
    backgroundColor = '#333',
    showDebugInfo = false,
}) => {
    // 使用 useRef 获取 Canvas 元素的引用
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (canvasRef.current) {
            const resizeObserver = new ResizeObserver(entries => {
                for (let entry of entries) {
                    if (entry.target === containerRef.current && canvasRef.current) {
                        const { width, height } = entry.contentRect;
                        canvasRef.current.width = width;
                        canvasRef.current.height = height;
                    }
                }
            });

            if (containerRef.current) {
                resizeObserver.observe(containerRef.current);
            }

            return () => {
                console.log('Arch3D SDK Viewport: Cleaning up 3D scene...');
                if (containerRef.current) {
                    resizeObserver.unobserve(containerRef.current);
                }
            };
        }
    }, []);

    return (
        <div
            ref={containerRef}
            className='bg-red-400'
            style={{
                width,
                height,
                backgroundColor,
                position: 'relative', // 确保 canvas 可以相对于此容器定位
                overflow: 'hidden',   // 避免内容溢出
                display: 'flex',      // 用于居中或弹性布局
                justifyContent: 'center',
                alignItems: 'center',
            }}
        >
            <canvas ref={canvasRef} style={{ display: 'block' }} />
            {showDebugInfo && (
                <div
                    style={{
                        position: 'absolute',
                        top: '10px',
                        left: '10px',
                        color: 'white',
                        backgroundColor: 'rgba(0,0,0,0.5)',
                        padding: '5px',
                        borderRadius: '3px',
                        fontSize: '12px',
                    }}
                >
                    SDK Viewport Debug Info: Ready12
                </div>
            )}
        </div>
    );
};