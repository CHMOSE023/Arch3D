import { useEffect } from 'react';
import { logSdkVersion, Viewport } from '@arch3d/sdk';

function App() {
  // 1. 调用 sdk 中的函数进行测试
  useEffect(() => {
    logSdkVersion(); // 应该会在浏览器控制台打印版本信息
  }, []);
  return (
    <div className='w-dvw h-dvh bg-gray-900 text-white'>
      <h1>Arch3D Editor 主界面</h1>
      {/* 2. 渲染 sdk 提供的 Viewport 组件 */}
      <div >
        <Viewport width="100%" height="100%" showDebugInfo={true} />
      </div>

    </div>
  )
}

export default App
