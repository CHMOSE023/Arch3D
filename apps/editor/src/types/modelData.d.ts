import * as THREE from "three";

export type ModelType = "cube" | "sphere" | "gltf";

export interface ModelData {
    id: string;
    type: ModelType;
    position: [number, number, number];
    rotation: [number, number, number];
    scale: [number, number, number];
    color?: string;
}

interface EditorStore {
    models: ModelData[];
    selectedId?: string;
    addModel: (type: ModelType) => void;
    deleteModel: (id: string) => void;
    updateModel: (id: string, partial: Partial<ModelData>) => void;
    selectModel: (id?: string) => void;
}