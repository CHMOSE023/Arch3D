
import { GlobalSignal } from "@/utils/globalSignal"
import { useEffect, useState } from "react"
function Assets() {
    const [message, setMessage] = useState('');
    console.log("开始-订阅消息");
    useEffect(() => {
        // 订阅消息
        console.log("开始-订阅消息");
        const binding = GlobalSignal.add((msg: string) => {
            console.log('B received:', msg);
            setMessage(msg);
        });
        return () => {
            binding.detach(); // 卸载时解绑
        };
    }, [])
    return (
        <div>
            Footer:{message}
        </div>
    )
}

export default Assets
