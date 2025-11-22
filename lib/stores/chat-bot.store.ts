import { create } from "zustand";

export interface ChatBotStore {
    isOpen: boolean;
    loading: boolean;
    error: string | null;
    message: string | null;

    open: () => void;
    close: () => void;
    sendMessage: (message: string) => Promise<string>;
}

export const chatBotStore = create<ChatBotStore>((set) => ({
    isOpen: false,
    loading: false,
    error: null,
    message: null,
    open: () => set({isOpen: true}),
    close: () => set({isOpen: false}),
    sendMessage: async (message): Promise<string> => {
      set({ loading: true, error: null });
        let result;
        try {
            const res = await fetch('/api/chatbot', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ message }),
            });

            if (!res.ok) {
            throw new Error(`Failed to fetch bot response: ${res.status}`);
            }

            const data = await res.json();
            result = data["data"]
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (err: any) {
            set({
            error: err.message ?? 'Unknown error',
            loading: false,
            message: null
            });
        }

        set({loading: false});
        return result
    },
}))