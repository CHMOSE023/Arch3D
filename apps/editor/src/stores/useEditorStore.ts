import { create } from "zustand";
import type { ModelData, ModelType } from "../types/modelData";

interface EditorStore {
    models: ModelData[];
    selectedId?: string;
    addModel: (type: ModelType) => void;
    deleteModel: (id: string) => void;
    updateModel: (id: string, partial: Partial<ModelData>) => void;
    selectModel: (id?: string) => void;
}

export const useEditorStore = create<EditorStore>((set, get) => ({
    models: [],
    selectedId: undefined,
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
                },
            ],
        })),
    deleteModel: (id) =>
        set((state) => ({
            models: state.models.filter((m) => m.id !== id),
            selectedId: state.selectedId === id ? undefined : state.selectedId,
        })),
    updateModel: (id, partial) =>
        set({
            models: get().models.map((m) =>
                m.id === id ? { ...m, ...partial } : m
            ),
        }),
    selectModel: (id) => set({ selectedId: id }),
}));
