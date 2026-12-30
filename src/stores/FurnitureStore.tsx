import create from "zustand";
import { STATIC_CATEGORIES, STATIC_FURNITURE } from "../api/static-data";

export interface Category {
    _id: string,
    name: string,
    visible: boolean
}

export interface FurnitureData {
    _id?: string,
    name?: string,
    width: number,
    height: number,
    imagePath: string,
    category?: string,
    zIndex?: number
}

export interface FurnitureStore {
    categories: Category[],
    currentFurnitureData: FurnitureData[]
    getCategories: () => void,
    getCurrentFurnitureData: (categoryId:string) => void
}

export const useFurnitureStore = create<FurnitureStore>(set => ({
    categories: [],
    currentFurnitureData: [],
    getCategories: () => {
        set(() => ({
            categories: STATIC_CATEGORIES.filter(category => category.visible)
        }));
    },
    getCurrentFurnitureData: (categoryId:string) => {
        set(() => ({
            currentFurnitureData: STATIC_FURNITURE.filter(item => item.category === categoryId)
        }));
    }
}))
