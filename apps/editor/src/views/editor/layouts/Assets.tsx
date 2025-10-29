import useAssetsStore from "@/stores/useAssetsStore";
import { useEffect, useState } from "react";

// 递归渲染分类树
function CategoryTree({ category }: { category: IAssets.Category | IAssets.MainCategory }) {
    const hasIcon = "icon" in category;
    const Icon = hasIcon ? category.icon : null;

    // 控制子节点展开/折叠
    const [open, setOpen] = useState(true);

    const hasChildren = category.children && category.children.length > 0;

    const toggleOpen = () => {
        if (hasChildren) setOpen(!open);
    };

    return (
        <div >
            {/* 每个节点行 */}
            <div
                className="flex items-center px-1 py-0.5 rounded cursor-pointer hover:bg-gray-300 transition-colors"
                onClick={toggleOpen}
            >
                {/* 可用图标 + 折叠指示符 */}
                {hasChildren && (
                    <span className="mr-1 text-gray-500 select-none">
                        {open ? "▾" : "▸"}
                    </span>
                )}
                {Icon && <Icon size={18} className="mr-2 text-gray-700" />}
                <span className="text-sm text-gray-800">{category.label}</span>
            </div>

            {/* 子节点 */}
            {hasChildren && open && (
                <div className="ml-3 border-l border-gray-100 pl-2">
                    {category.children.map((child) => (
                        <CategoryTree key={child.id} category={child} />
                    ))}
                </div>
            )}
        </div>
    );
}

function Assets() {
    const { categories, fetchCategory } = useAssetsStore(); // ✅ 调用 Hook
    // 页面加载时生成测试数据
    useEffect(() => {
        fetchCategory();
    }, []);
    return (
        <div>
            {categories.map((c) => (
                <CategoryTree key={c.key} category={c} />
            ))}
        </div>
    )
}

export default Assets
