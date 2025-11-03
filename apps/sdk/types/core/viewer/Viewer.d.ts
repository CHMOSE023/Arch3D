import * as THREE from 'three';
export interface ViewerEventMap {
    loaded: {};
    beforeAnimation: {
        delta: number;
    };
    afterAnimation: {
        delta: number;
        toBeRender: (_need: boolean) => void;
    };
    beforeRender: {
        delta: number;
    };
    afterRender: {
        delta: number;
    };
    beforeDestroy: {};
    afterDestroy: {};
    onPick: {
        intersect: THREE.Intersection;
        object: THREE.Object3D;
    };
    onDoubleClick: {
        intersect: THREE.Intersection;
        object: THREE.Object3D;
    };
    onKeyDown: {
        event: KeyboardEvent;
    };
    onKeyUp: {
        event: KeyboardEvent;
    };
    onPointerDown: {
        event: PointerEvent;
    };
    onPointerUp: {
        event: PointerEvent;
    };
    onPointerMove: {
        event: PointerEvent;
    };
    onTouchStart: {
        event: TouchEvent;
    };
    onTouchEnd: {
        event: TouchEvent;
    };
    onSceneBackgroundChange: {
        backgroundType: '' | 'Color' | 'Texture' | 'Equirectangular';
        background: null | THREE.Color | THREE.Texture;
    };
    onSceneEnvironmentChange: {
        environmentType: '' | 'Background' | 'Equirectangular' | 'ModelViewer';
        environment: null | THREE.Texture;
    };
}
export default class Viewer extends THREE.EventDispatcher<ViewerEventMap> {
    renderer: THREE.WebGLRenderer;
    camera: THREE.PerspectiveCamera;
    scene: THREE.Scene;
    sceneBox3: THREE.Box3;
    constructor();
}
