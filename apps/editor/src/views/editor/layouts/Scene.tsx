import { Canvas } from "@react-three/fiber";
import { OrbitControls, TransformControls } from "@react-three/drei";
import { useEditorStore } from "@/stores/useEditorStore";
import { useRef } from "react";
import * as THREE from "three";

const Scene = () => {
    const { models, selectedId, selectModel, updateModel } = useEditorStore();

    // 顶层 ref，用对象存储每个模型的 mesh 和 transform
    const meshRefs = useRef<{ [id: string]: THREE.Mesh | null }>({});
    const transformRefs = useRef<{ [id: string]: any }>({});

    return (
        <Canvas className="bg-gray-900" camera={{ position: [5, 5, 10], fov: 75 }}>
            <ambientLight />
            <directionalLight position={[10, 10, 10]} />
            <OrbitControls />
            {models.map((model) => (
                <mesh
                    key={model.id}
                    ref={(el: any) => (meshRefs.current[model.id] = el)}
                    position={new THREE.Vector3(...model.position)}
                    rotation={new THREE.Euler(...model.rotation)}
                    scale={new THREE.Vector3(...model.scale)}
                    onClick={(e: any) => {
                        e.stopPropagation();
                        selectModel(model.id);
                    }}
                >
                    {model.type === "cube" ? (
                        <boxGeometry args={[1, 1, 1]} />
                    ) : (
                        <sphereGeometry args={[0.5, 32, 32]} />
                    )}
                    <meshStandardMaterial color={model.color || "skyblue"} />

                    {/* {selectedId === model.id && (
                        <TransformControls
                            ref={(el) => { transformRefs.current[model.id] = el; }}
                            object={meshRefs.current[model.id]}
                            mode="translate"
                            onMouseDown={(e) => e.stopPropagation()}
                            onChange={() => {
                                const mesh = meshRefs.current[model.id];
                                if (!mesh) return;
                                updateModel(model.id, {
                                    position: [mesh.position.x, mesh.position.y, mesh.position.z],
                                    rotation: [mesh.rotation.x, mesh.rotation.y, mesh.rotation.z],
                                    scale: [mesh.scale.x, mesh.scale.y, mesh.scale.z],
                                });
                            }}
                        />
                    )} */}
                </mesh>
            ))}
        </Canvas>
    );
};

export default Scene;
