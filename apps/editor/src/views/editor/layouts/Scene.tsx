import Viewport from "./viewport/Viewport";
import { Storage } from "@/lib/Storage";
import { useEffect, useState } from "react";
import { GlobalSignal } from "@/utils/globalSignal"

const storage = Storage();

const Scene = () => {
    const [state, setState] = useState<any>(null);

    useEffect(() => {
        storage.init(() => {
            storage.get((data) => {
                setState(data ?? null);
            });
        });
    }, []);


    const handleSave = () => {
        const newData = {
            time: new Date().toLocaleString(),
            cameraPosition: [0, 0, 5],
            message: "保存的场景状态"
        };
        storage.set(newData);
        GlobalSignal.dispatch('Hello from A  保存'); // 发布消息
        console.log("发布消息 保存")
    };

    const handleClear = () => {
        storage.clear();
        setState(null);
        GlobalSignal.dispatch('Hello from A  删除'); // 发布消息
        console.log("发布消息 删除")
    };


    return (
        < div className="w-[calc(100vw-600px)] h-[calc(100vh-48px)] flex flex-col" >
            <Viewport />
            <div className="min-h-1/4">
                资源区
                <button
                    className="bg-blue-600 px-3 py-1 rounded mr-2"
                    onClick={handleSave}
                >
                    保存数据
                </button>
                <button
                    className="bg-red-600 px-3 py-1 rounded"
                    onClick={handleClear}
                >
                    清空数据
                </button>

                <div className="mt-4 text-sm">
                    <strong>当前数据：</strong>
                    <pre>{JSON.stringify(state, null, 2)}</pre>
                </div>
            </div>
        </div >
    );
};

export default Scene;
