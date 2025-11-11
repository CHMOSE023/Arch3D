import { useParams } from "react-router-dom";
import * as Layout from './layouts';
function Editor() {
    const params = useParams<{ projectId?: string }>();
    const projectId = (params.projectId || "").toLowerCase();
    console.log('projectId', projectId);
    return (
        <div className="w-dvw h-dvh relative flex flex-col overflow-hidden">
            <header className="h-12 border-b border-gray-200 flex items-center justify-between px-2">
                <Layout.Header />
            </header>
            <div className=" flex w-full  flex-1">
                {/* 左侧栏 */}
                <aside className="border-r border-gray-200 w-75 p-2">
                    <Layout.Assets />
                </aside>

                {/* 中心内容 */}
                <main className="flex-1 border-gray-200 relative">
                    <Layout.Scene />
                </main>

                {/* 右侧栏 */}
                <aside className="border-l border-gray-200 w-75" >
                    <Layout.Sidebar />
                </aside>


            </div>
            {/* 右侧栏 */}
            <aside className=" absolute bottom-0 border-gray-200 w-75" >
                <Layout.Footer />
            </aside>

        </div>
    )
}

export default Editor
