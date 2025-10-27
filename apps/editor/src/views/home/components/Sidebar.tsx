import React, { useState } from "react";
import {
    HiOutlineChevronLeft,
    HiOutlineChevronRight,
    HiOutlineCube,
    HiOutlineCircleStack,
    HiOutlineCloud,
    HiOutlineCog6Tooth,
    HiSquare3Stack3D,
    HiOutlineStar,
    HiOutlineBookOpen,
} from "react-icons/hi2";
import { IoLogoGithub } from "react-icons/io";
import { Link, NavLink } from "react-router-dom";

const menuItems = [
    { to: "/Project", label: "项目", icon: <HiOutlineCube /> },
    { to: "/DataCenter", label: "数据中心", icon: <HiOutlineCircleStack /> },
    { to: "/AssetsCenter", label: "资源中心", icon: <HiOutlineCloud /> },
    { to: "/SettingCenter", label: "设置中心", icon: <HiOutlineCog6Tooth /> },
];

const Sidebar: React.FC = () => {
    const [collapsed, setCollapsed] = useState(false);
    return (
        <div className={`${collapsed ? "w-[72px]" : "w-64"} relative h-full flex flex-col border-r border-gray-200`}   >
            {/* 顶部 */}
            <div className="pt-3 pb-2 flex items-center justify-center text-gray-700 ">
                {collapsed ? (
                    <HiSquare3Stack3D size={28} />
                ) : (
                    <div className="text-xl font-bold flex gap-x-1 items-center">   <HiSquare3Stack3D size={28} />Arch3D Editor</div>
                )}
            </div>

            <div className="border-t   m-3  border-gray-200"></div>

            {/* 菜单 */}
            <nav className="flex flex-col flex-1 p-2 gap-1">
                {menuItems.map((item) => (
                    <NavLink
                        key={item.to}
                        to={item.to}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-2 rounded-md transition-colors 
                             ${isActive ? "bg-blue-100 text-blue-600" : "text-gray-700 hover:bg-gray-100"}`
                        }
                    >
                        {React.cloneElement(item.icon, { size: collapsed ? 28 : 20 })}
                        {!collapsed && <span className="text-nowrap">{item.label}</span>}
                    </NavLink>
                ))}

                {/* 横线 */}
                <div className="border-t m-3 border-gray-200"></div>
                {/* 新窗口打开 */}
                <Link
                    target="_blank"
                    rel="noopener noreferrer"
                    to="https://github.com/CHMOSE023/Arch3D.git"
                    className="flex items-center gap-3 px-4 py-2 rounded-md transition-colors text-gray-700 hover:bg-gray-100 cursor-pointer"
                >
                    <IoLogoGithub size={collapsed ? 28 : 20} />
                    {!collapsed && <span className="text-nowrap">GitHub</span>}
                </Link>

                <a
                    className="flex items-center gap-3 px-4 py-2 rounded-md transition-colors text-gray-700 hover:bg-gray-100 cursor-pointer"
                >

                    <HiOutlineBookOpen size={collapsed ? 28 : 20} />
                    {!collapsed && <span className="text-nowrap">文档</span>}
                </a>
                <a
                    className="flex items-center gap-3 px-4 py-2 rounded-md transition-colors text-gray-700 hover:bg-gray-100 cursor-pointer"
                >
                    <HiOutlineStar size={collapsed ? 28 : 20} />
                    {!collapsed && <span className="text-nowrap">推广中心</span>}
                </a>
            </nav>

            {/* 底部信息 */}
            {!collapsed && (
                <div className="absolute bottom-4 w-full text-center text-gray-500 text-sm text-nowrap">
                    <div>Version 0.0.1</div>
                    <div>Made By QmBIM</div>
                    <div>渝ICP备20251027XXXX号</div>
                </div>
            )}

            {/* 折叠按钮 */}
            <button
                onClick={() => setCollapsed(!collapsed)}
                className="absolute top-1/2 -right-3 text-gray-300 hover:text-gray-500 cursor-pointer rounded-full border p-1 bg-white shadow-2xl"
            >
                {collapsed ? <HiOutlineChevronLeft size={15} /> : <HiOutlineChevronRight size={15} />}
            </button>
        </div>
    );
};

export default Sidebar;
