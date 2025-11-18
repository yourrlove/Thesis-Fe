import { create } from "zustand";

export interface ChatBotStore {
    isOpen: boolean;
    open: () => void;
    close: () => void;
}

export const chatBotStore = create<ChatBotStore>((set) => ({
    isOpen: false,
    open: () => set({isOpen: true}),
    close: () => set({isOpen: false})
}))