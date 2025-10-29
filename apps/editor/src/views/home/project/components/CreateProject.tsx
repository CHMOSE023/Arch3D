import { useState } from "react";
import { Description, Dialog, DialogPanel, DialogTitle } from '@headlessui/react'
function CreateProject() {
    let [isOpen, setIsOpen] = useState(false)
    return (
        <div
            className="w-full h-full flex flex-col justify-between "
            onClick={() => setIsOpen(true)}
        >
            <div className="font-semibold text-gray-700 mb-2">创建项目 </div>
            <div className="text-sm text-gray-500">使用标准项目模板</div>
            {/* 弹窗 */}
            <Dialog
                open={isOpen}
                onClose={() => setIsOpen(false)}
                transition
                className="fixed inset-0 flex w-screen items-center justify-center bg-black/30 p-4 transition duration-300 ease-out data-closed:opacity-0"
            >
                <DialogPanel className="max-w-lg space-y-4 bg-white p-6 rounded-2xl  min-w-120">
                    <DialogTitle className="font-bold">创建项目</DialogTitle>
                    <Description>描述</Description>
                    <p>使用标准项目模板</p>
                    <div className="flex gap-4 justify-end mt-8">
                        <button onClick={() => setIsOpen(false)} className=" bg-red-500 not-last: text-white p-2 w-24 rounded-lg  ">取消</button>
                        <button onClick={() => setIsOpen(false)} className=" bg-blue-500 text-white p-2 w-24   rounded-lg  ">确定</button>
                    </div>
                </DialogPanel>
            </Dialog>
        </div>
    )
}
export default CreateProject
