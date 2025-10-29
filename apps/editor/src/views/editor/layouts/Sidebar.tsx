import { useEditorStore } from "@/stores/useEditorStore";
import { Leva, useControls } from "leva"; //React GUI 控制面板库
function Sidebar() {

    const { models, addModel, deleteModel, selectedId, updateModel } = useEditorStore();

    const selectedModel = models.find((m) => m.id === selectedId);

    // Leva GUI 控制选中模型
    useControls("Selected Model", {
        px: { value: selectedModel?.position[0] ?? 0, step: 0.1 },
        py: { value: selectedModel?.position[1] ?? 0, step: 0.1 },
        pz: { value: selectedModel?.position[2] ?? 0, step: 0.1 },
        rx: { value: selectedModel?.rotation[0] ?? 0, step: 0.1 },
        ry: { value: selectedModel?.rotation[1] ?? 0, step: 0.1 },
        rz: { value: selectedModel?.rotation[2] ?? 0, step: 0.1 },
        sx: { value: selectedModel?.scale[0] ?? 1, step: 0.1 },
        sy: { value: selectedModel?.scale[1] ?? 1, step: 0.1 },
        sz: { value: selectedModel?.scale[2] ?? 1, step: 0.1 },
    });

    return (
        <div className="flex flex-col gap-y-2 p-2 w-64 border-r border-gray-700">
            <div className="flex gap-x-2">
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

            <div className="flex flex-col gap-y-1 mt-2">
                {models.map((m) => (
                    <div key={m.id} className="flex justify-between items-center">
                        <span>{m.type}</span>
                        <button
                            className="bg-gray-200 rounded-sm px-1 py-0.5"
                            onClick={() => deleteModel(m.id)}
                        >
                            Delete
                        </button>
                    </div>
                ))}
            </div>

            <Leva collapsed />
        </div>
    );
}

export default Sidebar
