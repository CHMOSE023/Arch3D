import Viewport from "./viewport/Viewport";

const Scene = () => {
    return (
        < div className="w-[calc(100vw-600px)] h-[calc(100vh-48px)] flex flex-col" >
            <Viewport />
            <div className="min-h-1/4">
                资源区
            </div>
        </div >
    );
};

export default Scene;
