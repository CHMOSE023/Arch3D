import { default as Viewer } from '../viewer/Viewer';
import * as THREE from 'three';
export declare class App {
    /**
     * 默认场景
     */
    scene: THREE.Scene;
    /**
     * 辅助场景
     */
    sceneHelpers: THREE.Scene;
    /**
     * 场景默认相机
     */
    camera: THREE.PerspectiveCamera;
    /**
    * 当前视口示例，实例化视口时赋值
    */
    viewer: Viewer | null;
}
declare const app: App;
export default app;
