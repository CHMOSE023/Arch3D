
import React from "react";
import Sidebar from "@/views/home/components/Sidebar";
import TopBar from "@/views/home/components/TopBar";

interface HomeLayoutProps {
    children: React.ReactNode;
}
const HomeLayout: React.FC<HomeLayoutProps> = ({ children }) => {
    return (
        <div className="w-dvw h-dvh  flex ">
            <div className="h-full">
                <Sidebar />
            </div>
            <main className="flex-1 flex flex-col h-full ">
                <TopBar />
                <div className="flex-1 flex overflow-hidden ">
                    {children}
                </div>
            </main>
        </div>
    );
};
export default HomeLayout