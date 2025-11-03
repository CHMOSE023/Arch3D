import * as THREE from 'three';
import Viewer from '../viewer/Viewer';
const _DEFAULT_CAMERA = new THREE.PerspectiveCamera(45, 1, 0.01, 100 * 1000);
_DEFAULT_CAMERA.name = "默认相机";
_DEFAULT_CAMERA.position.set(0, 5, 10);
_DEFAULT_CAMERA.lookAt(new THREE.Vector3());

export class App {
    /**
     * 默认场景
     */
    public scene: THREE.Scene = new THREE.Scene();

    /**
     * 辅助场景
     */
    public sceneHelpers: THREE.Scene = new THREE.Scene();

    /**
     * 场景默认相机
     */
    public camera: THREE.PerspectiveCamera = _DEFAULT_CAMERA.clone();

    /**
    * 当前视口示例，实例化视口时赋值
    */
    public viewer: Viewer | null = null;
}

const app = new App();
export default app;