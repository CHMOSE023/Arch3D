
import { useEditorStore } from "@/stores/useEditorStore";

export default function Sidebar() {
    const { models, selectedId, addModel, deleteModel, updateModel, selectModel } = useEditorStore();
    const selectedModel = models.find((m) => m.id === selectedId);

    const handlePositionChange = (axis: number, value: string) => {
        if (!selectedModel) return;
        const num = parseFloat(value) || 0;
        const newPos: [number, number, number] = [
            axis === 0 ? num : selectedModel.position[0],
            axis === 1 ? num : selectedModel.position[1],
            axis === 2 ? num : selectedModel.position[2],
        ];
        updateModel(selectedModel.id, { position: newPos });
    };

    const handleRotationChange = (axis: number, value: string) => {
        if (!selectedModel) return;
        const num = parseFloat(value) || 0;
        const newRot: [number, number, number] = [
            axis === 0 ? num : selectedModel.rotation[0],
            axis === 1 ? num : selectedModel.rotation[1],
            axis === 2 ? num : selectedModel.rotation[2],
        ];
        updateModel(selectedModel.id, { rotation: newRot });
    };

    const handleScaleChange = (axis: number, value: string) => {
        if (!selectedModel) return;
        const num = parseFloat(value) || 1;
        const newScale: [number, number, number] = [
            axis === 0 ? num : selectedModel.scale[0],
            axis === 1 ? num : selectedModel.scale[1],
            axis === 2 ? num : selectedModel.scale[2],
        ];
        updateModel(selectedModel.id, { scale: newScale });
    };
    console.log(selectedModel);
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

            {/* 模型列表 */}
            <div className="flex flex-col gap-y-1 mt-2">
                {models.map((m) => (
                    <div
                        key={m.id}
                        className={`flex justify-between items-center p-1 rounded cursor-pointer ${selectedId === m.id ? "bg-blue-100" : ""
                            }`}
                        onClick={() => selectModel(m.id)}
                    >
                        <span>{m.type}</span>
                        <button
                            className="bg-gray-200 rounded-sm px-1 py-0.5"
                            onClick={(e) => {
                                e.stopPropagation(); // 阻止触发 selectModel
                                deleteModel(m.id);    // 正常删除
                            }}
                        >
                            删除
                        </button>
                    </div>
                ))}
            </div>

            {/* 选中模型参数面板 */}
            {selectedModel && (
                <div className="mt-4 border-t border-gray-200 pt-2">
                    <h3 className="font-bold mb-2">位置</h3>
                    <div className="flex gap-x-1 mb-2">
                        {["X", "Y", "Z"].map((axis, i) => (
                            <input
                                key={axis}
                                type="number"
                                step="0.1"
                                value={selectedModel.position[i]}
                                onChange={(e) => handlePositionChange(i, e.target.value)}
                                className="border px-1 py-0.5 w-16"
                                placeholder={axis}
                            />
                        ))}
                    </div>

                    <h3 className="font-bold mb-2">旋转</h3>
                    <div className="flex gap-x-1 mb-2">
                        {["X", "Y", "Z"].map((axis, i) => (
                            <input
                                key={axis}
                                type="number"
                                step="0.01"
                                value={selectedModel.rotation[i]}
                                onChange={(e) => handleRotationChange(i, e.target.value)}
                                className="border px-1 py-0.5 w-16"
                                placeholder={axis}
                            />
                        ))}
                    </div>

                    <h3 className="font-bold mb-2">缩放</h3>
                    <div className="flex gap-x-1">
                        {["X", "Y", "Z"].map((axis, i) => (
                            <input
                                key={axis}
                                type="number"
                                step="0.1"
                                value={selectedModel.scale[i]}
                                onChange={(e) => handleScaleChange(i, e.target.value)}
                                className="border px-1 py-0.5 w-16"
                                placeholder={axis}
                            />
                        ))}
                    </div>
                </div>
            )}



        </div>
    );
}