import { useEffect, useRef } from "react";
import { App, Viewer } from "@arch3d/engine"
import ViewportInfo from "./ViewportInfo";
import Toolbar from "./Toolbar";
import BIMProperties from "./BIMProperties";
import IFCProperties from "./IFCProperties";

const Viewport = () => {
    const divRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
        if (!divRef.current) return;

        // 确保 Viewer 单例
        if (!App.viewer) {
            App.viewer = new Viewer();
        }

        const viewer = App.viewer;

        // 如果 canvas 没有添加到 DOM，则 append
        if (!divRef.current.contains(viewer.renderer.domElement)) {
            divRef.current.appendChild(viewer.renderer.domElement);
        }

        // 定义更新尺寸的函数
        const updateSize = () => {
            const width = divRef.current?.clientWidth ?? 400;
            const height = divRef.current?.clientHeight ?? 400;

            viewer.renderer.setSize(width, height);
            App.camera.aspect = width / height;
            App.camera.updateProjectionMatrix();
        };

        // 使用 ResizeObserver 监听 div 尺寸变化
        const resizeObserver = new ResizeObserver(() => {
            updateSize();
        });
        resizeObserver.observe(divRef.current);

        // 初始化一次尺寸
        updateSize();

        return () => {
            resizeObserver.disconnect();
        };
    }, []);

    return (
        <div className="w-full h-full">
            <Toolbar />
            <div ref={divRef} className="w-full h-full ">
                <ViewportInfo />
            </div>
            {/* RVT BIM 构件信息悬浮框 */}
            <BIMProperties />

            {/*  IFC BIM 构件信息悬浮框    */}
            <IFCProperties />
        </div>
    )

}
export default Viewport;