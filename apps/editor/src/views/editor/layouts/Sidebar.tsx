import * as THREE from 'three';
import { App } from "@arch3d/engine"

import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

export default function Sidebar() {

    const loader = new GLTFLoader();

    /**
     * 向场景中添加 glTF 模型（不使用环境贴图）
     */
    const addModel = async (mode: string) => {
        console.log("📦 addModel:", mode);

        const scene = App.viewer?.scene;
        if (!scene) {
            console.warn("⚠️ Scene not found!");
            return;
        }

        const modelUrl = mode === "cube" ? "/models/Box.glb" : "/models/sphere.glb";

        // === 添加基础灯光（仅一次）===
        if (scene.children.filter(o => o.isLight).length === 0) {
            console.log("💡 添加默认灯光");
            const ambient = new THREE.AmbientLight(0xffffff, 0.6);
            const dirLight = new THREE.DirectionalLight(0xffffff, 1);
            dirLight.position.set(5, 10, 5);
            dirLight.castShadow = true;
            scene.add(ambient, dirLight);
        }

        // === 加载模型 ===
        loader.load(
            modelUrl,
            (gltf) => {
                const model = gltf.scene;
                model.name = `Model_${mode}`;
                model.position.set(0, 0, 0);
                model.scale.set(1, 1, 1);

                // 修正材质、阴影
                model.traverse((child) => {
                    if (child.isMesh) {
                        child.castShadow = true;
                        child.receiveShadow = true;

                        // 若模型未定义材质，则指定默认颜色
                        if (!child.material) {
                            child.material = new THREE.MeshStandardMaterial({
                                color: mode === "cube" ? 0x00ff00 : 0x0077ff,
                                metalness: 0.2,
                                roughness: 0.7,
                            });
                        }

                        // 修正颜色空间
                        if (child.material.map) {
                            child.material.map.colorSpace = THREE.SRGBColorSpace;
                        }
                    }
                });

                // 自动居中模型
                const box = new THREE.Box3().setFromObject(model);
                const center = box.getCenter(new THREE.Vector3());
                model.position.sub(center);

                scene.add(model);
                console.log("✅ 模型加载完成:", model);
            },
            (progress) => {
                if (progress.total)
                    console.log(`📊 加载进度: ${(progress.loaded / progress.total * 100).toFixed(2)}%`);
            },
            (error) => {
                console.error("❌ 模型加载失败:", error);
            }
        );
    };



    return (
        <div className="flex flex-col gap-y-2 p-2 border-gray-700 w-60">
            {/* 添加模型 */}
            <div className="flex gap-x-2 border-b p-2 border-gray-200">
                <button
                    className="bg-gray-200 rounded-sm px-2 py-1"
                    onClick={() => addModel("cube")}
                >
                    Cube
                </button>
                <button
                    className="bg-gray-200 rounded-sm px-2 py-1"
                    onClick={() => addModel("sphere")}
                >
                    Sphere
                </button>
            </div>



        </div>
    );
}