import * as THREE from 'three';
import App from "../app/App";

export interface ViewerEventMap {
    // 场景加载完成时执行，仅执行一次
    loaded: {};

    // 场景当前动画帧循环开始之前触发，每一帧执行一次
    beforeAnimation: { delta: number };

    // 场景当前动画帧循环完成之后立即触发，每一帧执行一次
    afterAnimation: { delta: number, toBeRender: (_need: boolean) => void };

    // 场景当前动画帧循环完成之后渲染之前触发，每一次渲染执行一次
    beforeRender: { delta: number };

    // 场景当前帧渲染完成之后触发，每一次渲染执行一次
    afterRender: { delta: number };

    // 场景销毁前调用，仅执行一次
    beforeDestroy: {};

    // 场景销毁后调用，仅执行一次
    afterDestroy: {};

    // 模型单击事件
    onPick: { intersect: THREE.Intersection, object: THREE.Object3D };

    // 模型双击事件
    onDoubleClick: { intersect: THREE.Intersection, object: THREE.Object3D };

    // 键盘按下事件(全局)
    onKeyDown: { event: KeyboardEvent };

    // 键盘抬起事件(全局)
    onKeyUp: { event: KeyboardEvent };

    //指针按下事件(全局)
    onPointerDown: { event: PointerEvent };

    //指针抬起事件(全局)
    onPointerUp: { event: PointerEvent };

    //指针移动事件(全局)
    onPointerMove: { event: PointerEvent };

    //触屏按下事件(全局)
    onTouchStart: { event: TouchEvent };

    //触屏释放事件(全局)
    onTouchEnd: { event: TouchEvent };

    // 场景背景变更
    onSceneBackgroundChange: {
        backgroundType: '' | 'Color' | 'Texture' | 'Equirectangular',
        background: null | THREE.Color | THREE.Texture
    }

    // 场景环境变更
    onSceneEnvironmentChange: {
        environmentType: '' | 'Background' | 'Equirectangular' | 'ModelViewer',
        environment: null | THREE.Texture
    }
}


export default class Viewer extends THREE.EventDispatcher<ViewerEventMap> {
    public renderer: THREE.WebGLRenderer;
    public camera: THREE.PerspectiveCamera;
    public scene: THREE.Scene;
    public sceneBox3 = new THREE.Box3();
    constructor() {
        super();

        App.viewer = this;
        this.camera = App.camera;
        this.scene = App.scene;

        this.renderer = new THREE.WebGLRenderer({ antialias: true });

        const geometry = new THREE.BoxGeometry(1, 1, 1);
        const material = new THREE.MeshNormalMaterial();

        const mesh = new THREE.Mesh(geometry, material);
        this.scene.add(mesh);

        const animation = (time: any) => {
            mesh.rotation.x = time / 2000;
            mesh.rotation.y = time / 1000;

            this.renderer.render(this.scene, this.camera);
        }

        this.renderer.setAnimationLoop(animation);

    }


}