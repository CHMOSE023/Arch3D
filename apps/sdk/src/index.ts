// 1. 导出您的核心组件（Viewport.tsx）
export { Viewport } from './Viewport';

// 2. 导出一个简单的测试函数
export function logSdkVersion() {
    const version = "1.0.0"; // 假设这是 SDK 的版本号
    console.log(`[Arch3D SDK] SDK version ${version} initialized successfully.`);
    return version;
}

