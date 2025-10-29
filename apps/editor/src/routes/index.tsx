import { lazy, type JSX, type ReactNode, type ComponentType } from "react";

const HomeLayout = lazy(() => import("@/layouts/HomeLayout"));
const Project = lazy(() => import("@/views/home/project"));
const DataCenter = lazy(() => import("@/views/home/dataCenter"));
const AssetsCenter = lazy(() => import("@/views/home/assetsCenter"));
const SettingCenter = lazy(() => import("@/views/home/settingCenter"));
const Editor = lazy(() => import("@/views/editor"));

export interface RouteItem {
    path: string;
    element: JSX.Element;
    layout?: ComponentType<{ children: ReactNode }>;
    title?: string;
}

const Routes: RouteItem[] = [
    {
        path: "/",
        layout: HomeLayout,
        element: <Project />,
        title: "项目",
    },
    {
        path: "/Project/:type?",
        layout: HomeLayout,
        element: <Project />,
        title: "项目",
    },
    {
        path: "/DataCenter",
        layout: HomeLayout,
        element: <DataCenter />,
        title: "数据中心",
    },
    {
        path: "/AssetsCenter",
        layout: HomeLayout,

        element: <AssetsCenter />,
        title: "资源中心",
    },
    {
        path: "/SettingCenter",
        layout: HomeLayout,
        element: <SettingCenter />,
        title: "设置中心",
    },
    {
        path: "/editor",
        element: <Editor />,
        title: "编辑",
    },
    {
        path: "/editor/:projectId?",
        element: <Editor />,
        title: "编辑",
    }
];

export default Routes;



