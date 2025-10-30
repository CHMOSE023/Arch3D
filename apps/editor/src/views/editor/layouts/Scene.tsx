import { Canvas } from "@react-three/fiber";
import { OrbitControls, TransformControls } from "@react-three/drei";
import { useEditorStore } from "@/stores/useEditorStore";
import { useRef, useEffect, memo } from "react";
import * as THREE from "three";
import throttle from "lodash.throttle";

// ---------------- TransformController ----------------
const TransformController = ({
    selectedMesh,
    selectedId,
    updateModel,
    orbitRef,
}: {
    selectedMesh: React.RefObject<THREE.Mesh | null>;
    selectedId: string | null;
    updateModel: (id: string, data: { position?: [number, number, number] }) => void;
    orbitRef: React.RefObject<any>;
}) => {
    const transformRef = useRef<any>(null);

    useEffect(() => {
        if (!transformRef.current) return;
        const controls = transformRef.current;

        // 安全绑定对象：有选中才绑定，否则 detach
        if (selectedMesh.current && selectedId) {
            controls.attach(selectedMesh.current);
        } else {
            controls.detach(); // 安全解绑，防止 crash
        }

        // 节流更新模型位置
        const handleChange = throttle(() => {
            if (!selectedMesh.current || !selectedId) return;
            const pos = selectedMesh.current.position.toArray() as [number, number, number];
            updateModel(selectedId, { position: pos });
        }, 16);

        controls.addEventListener("objectChange", handleChange);
        return () => controls.removeEventListener("objectChange", handleChange);
    }, [selectedId, selectedMesh.current]);

    return (
        <TransformControls
            ref={transformRef}
            onMouseDown={() => (orbitRef.current.enabled = false)}
            onMouseUp={() => (orbitRef.current.enabled = true)}
        />
    );
};

// ---------------- 单个模型组件 ----------------
const ModelMesh = memo(
    ({
        model,
        isSelected,
        selectedMesh,
        selectModel,
    }: {
        model: any;
        isSelected: boolean;
        selectedMesh: React.RefObject<THREE.Mesh | null>;
        selectModel: (id: string | null) => void;
    }) => {
        const position = new THREE.Vector3(...model.position);
        const rotation = new THREE.Euler(...model.rotation);
        const scale = new THREE.Vector3(...model.scale);

        return (
            <mesh
                ref={isSelected ? selectedMesh : null}
                position={position}
                rotation={rotation}
                scale={scale}
                onClick={(e) => {
                    e.stopPropagation();
                    selectModel(model.id);
                }}
            >
                {model.type === "cube" ? (
                    <boxGeometry args={[1, 1, 1]} />
                ) : (
                    <sphereGeometry args={[0.5, 32, 32]} />
                )}
                <meshStandardMaterial
                    color={isSelected ? "yellow" : model.color || "skyblue"}
                    emissive={isSelected ? "yellow" : "black"}
                    emissiveIntensity={isSelected ? 0.5 : 0}
                />
            </mesh>
        );
    }
);

// ---------------- 场景 ----------------
const Scene = () => {
    const { models, selectedId, selectModel, updateModel } = useEditorStore();

    const selectedMesh = useRef<THREE.Mesh | null>(null);
    const orbitRef = useRef<any>(null);

    // 清空 selectedMesh 当 selectedId 为 null
    useEffect(() => {
        if (!selectedId) selectedMesh.current = null;
    }, [selectedId]);

    return (
        <div className="w-[calc(100vw-600px)] h-[calc(100vh-48px)]">
            <Canvas
                camera={{ position: [5, 5, 10], fov: 75 }}
                className="bg-gray-900"
                onPointerMissed={() => selectModel(null)}
            >
                <ambientLight />
                <pointLight position={[10, 10, 10]} />
                <directionalLight position={[10, 10, 20]} />

                <OrbitControls ref={orbitRef} />

                {models.map((m) => (
                    <ModelMesh
                        key={m.id}
                        model={m}
                        isSelected={selectedId === m.id}
                        selectedMesh={selectedMesh}
                        selectModel={selectModel}
                    />
                ))}

                {/* 一直渲染 TransformControls，但安全绑定/解绑 */}

                {
                    selectedId && <TransformController
                        selectedMesh={selectedMesh}
                        selectedId={selectedId}
                        updateModel={updateModel}
                        orbitRef={orbitRef}
                    />
                }

            </Canvas>
        </div>
    );
};

export default Scene;
