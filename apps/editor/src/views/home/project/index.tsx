import { NavLink, useParams } from "react-router-dom";
import MyProject from "./MyProject";
import SharedProject from "./SharedProject";
import type { JSX } from "react";

const projectComponents: Record<string, JSX.Element> = {
    myproject: <MyProject />,
    sharedproject: <SharedProject />,
};

function Project() {
    const params = useParams<{ type?: string }>();
    const type = (params.type || "SharedProject").toLowerCase();

    const previewArea = (
        <div className="  border-b h-12  pl-4 pr-2  pt-2 mr-2 ml-2 flex border-gray-200 ">
            {/* 选项卡 */}
            <NavLink to="/Project/MyProject" className={({ isActive }) => isActive ? " text-blue-500 mr-4 flex justify-center items-center p-2  border-b-2" : "mr-2   rounded-t-md  flex justify-center items-center p-2"}>
                我的项目
            </NavLink>
            <NavLink to="/Project/SharedProject" className={({ isActive }) => isActive ? " text-blue-500 flex justify-center items-center p-2 border-b-2" : "   rounded-t-md  flex justify-center items-center p-2"}>
                共享项目
            </NavLink>
        </div>
    );

    const Content = projectComponents[type] || <div>未知类型</div>;

    return (
        <div className=" w-full flex  flex-col ">
            <div className="w-full h-1/4">
                <img src="/static/images/home.jpg" alt="项目展示" className="object-cover w-full h-full" />
            </div>
            {previewArea}
            <div className="pl-5 pr-5 pt-5 overflow-y-auto">
                {Content}
            </div>
        </div>
    );
}

export default Project;
