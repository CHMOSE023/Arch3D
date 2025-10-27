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
        <div className="mb-4">

            {/* 选项卡 */}
            <div>
                <NavLink to="/Project/MyProject" className={({ isActive }) => isActive ? "font-bold text-blue-500 mr-4" : "mr-4"}>
                    我的项目
                </NavLink>
                <NavLink to="/Project/SharedProject" className={({ isActive }) => isActive ? "font-bold text-blue-500" : ""}>
                    共享项目
                </NavLink>
            </div>
        </div>
    );

    const Content = projectComponents[type] || <div>未知类型</div>;

    return (
        <div className=" w-full">
            <div className="w-full h-70">
                <img
                    src="/static/images/home.png"
                    alt="项目展示"
                    className="object-cover w-full h-full"
                />
            </div>
            {previewArea}
            {Content}
        </div>
    );
}

export default Project;
