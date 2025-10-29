import { create } from "zustand";
import { BiCubeAlt, BiImage, BiHeartCircle, BiMapAlt, } from "react-icons/bi";
import { MdOpacity, MdHdrStrong } from "react-icons/md";

interface IAssetsState {
    categories: IAssets.MainCategory[],
    fetchCategory: () => Promise<void>;
    getCategoryChildren: (category: string) => IAssets.Category[];
}

const TestCategories: IAssets.MainCategory[] = [
    {
        key: "Model",
        label: "模型",
        icon: BiCubeAlt,
        children: [
            { id: 1, key: "Car", label: "Car", pkey: null, sortNum: 1, type: "Model", children: [] },
            { id: 2, key: "Building", label: "Building", pkey: null, sortNum: 2, type: "Model", children: [] },
        ],
    },
    {
        key: "Material",
        label: "材质",
        icon: MdOpacity,
        children: [
            { id: 3, key: "Wood", label: "Wood", pkey: null, sortNum: 1, type: "Material", children: [] },
            { id: 4, key: "Metal", label: "Metal", pkey: null, sortNum: 2, type: "Material", children: [] },
        ],
    },
    {
        key: "Texture",
        label: "图片",
        icon: BiImage,
        children: [
            { id: 5, key: "Brick", label: "Brick", pkey: null, sortNum: 1, type: "Texture", children: [] },
            { id: 6, key: "Glass", label: "Glass", pkey: null, sortNum: 2, type: "Texture", children: [] },
        ],
    },
    { key: "Billboard", label: "布告板", icon: BiHeartCircle, children: [] },
    { key: "HDR", label: "天空盒", icon: MdHdrStrong, children: [] },
    { key: "Tiles", label: "瓦片", icon: BiMapAlt, children: [] },
];

const useAssetsStore = create<IAssetsState>((set, get) => ({
    categories: [
        { key: "Model", label: "Model", icon: BiCubeAlt, children: [] },
        { key: "Material", label: "Material", icon: MdOpacity, children: [] },
        { key: "Texture", label: "Texture", icon: BiImage, children: [] },
        { key: "Billboard", label: "Billboard", icon: BiHeartCircle, children: [] },
        { key: "HDR", label: "HDR", icon: MdHdrStrong, children: [] },
        { key: "Tiles", label: "3D Tiles", icon: BiMapAlt, children: [] },
    ],

    fetchCategory: async () => {


        set({ categories: TestCategories });
    },

    getCategoryChildren: (category: string) => {
        const c = get().categories.find((c) => c.key === category);
        if (!c) return [] as IAssets.Category[];

        return c.children as IAssets.Category[];
    },
}));

export default useAssetsStore;