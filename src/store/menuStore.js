import { create } from "zustand";

export const useMenuStore = create((set) => ({
    isEnabled: true,
    setIsEnabled: (isEnabled) => set({isEnabled})
}));
