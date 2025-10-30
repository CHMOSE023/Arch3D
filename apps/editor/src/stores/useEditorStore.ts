import { create } from "zustand";
import type { ModelData, ModelType } from "../types/modelData";

interface EditorStore {
    models: ModelData[];
    selectedId: string | null;
    addModel: (type: ModelType) => void;
    deleteModel: (id: string) => void;
    updateModel: (id: string, partial: Partial<ModelData>) => void;
    selectModel: (id: string | null) => void;
}

export const useEditorStore = create<EditorStore>((set, get) => ({
    models: [],
    selectedId: null,
    addModel: (type: ModelType) =>
        set((state) => ({
            models: [
                ...state.models,
                {
                    id: Date.now().toString(),
                    type,
                    position: [0, 0, 0],
                    rotation: [0, 0, 0],
                    scale: [1, 1, 1],
                    color: "skyblue",
                },
            ],
        })),
    deleteModel: (id: string) =>
        set((state) => ({
            models: state.models.filter((m) => m.id !== id),
            selectedId: state.selectedId === id ? null : state.selectedId,
        })),
    updateModel: (id: string, partial: Partial<ModelData>) =>
        set({
            models: get().models.map((m) => (m.id === id ? { ...m, ...partial } : m)),
        }),
    selectModel: (id: string | null) => set({ selectedId: id }),
}));
