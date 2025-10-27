import React from "react";
import { HiMiniUserCircle } from "react-icons/hi2";

const TopBar: React.FC = () => {
    return (
        <div className={`h-[42px] border-b   flex items-center  justify-end  pr-5  border-gray-200`}   >
            {/* 右侧区域 */}
            <div className="flex items-center gap-4 text-sm text-gray-600">
                <HiMiniUserCircle size={24} />
            </div>
        </div>
    );
};

export default TopBar;
