import { Signal } from "@/lib/Signals";

// globalSignal 是 模块顶层变量，只会在模块第一次被加载时执行一次 new Signal()。
export const GlobalSignal = new Signal();