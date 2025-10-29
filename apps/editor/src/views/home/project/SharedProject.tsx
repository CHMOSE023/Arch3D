import CreateProject from "./components/CreateProject"
import ProjectDetail from "./components/ProjectDetail"
function SharedProject() {
    return (
        // grid布局
        <div className="w-full grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 ">
            <div className="min-h-55 sm:min-h-45 md:min-h-50 lg:min-h-55 xl:min-h-55 border border-gray-200 rounded-xl p-4 hover:shadow-xl cursor-pointer transition-shadow bg-gray-100 "  >
                <CreateProject />
            </div>
            {Array.from({ length: 12 }).map((_, i) => (
                // 新选项卡打开
                <a
                    key={i}
                    href={`/editor/${i}`}  // 每个项目详情页路径
                    target="_blank"        // 新标签页打开
                    rel="noopener noreferrer"    // 安全性最佳实践
                    className="min-h-55 sm:min-h-45 md:min-h-50 lg:min-h-55 xl:min-h-58  
                     border border-gray-200 rounded-xl p-4 hover:shadow-xl cursor-pointer transition-shadow bg-white flex flex-col justify-between"
                >
                    <ProjectDetail />
                </a>
            ))}
        </div>
    )
}
export default SharedProject
