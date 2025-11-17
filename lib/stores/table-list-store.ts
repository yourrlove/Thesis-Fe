import { create } from "zustand";

export interface NeonSchema {
  schema: string;
  name: string;
  columns: { name: string; data_type: string }[];
}

export interface TableListStore {
  tables: NeonSchema[];
  loading: boolean;
  error: string | null;

  fetchTableList: () => Promise<void>;
  clearTableList: () => void;
}

export const tableListStore = create<TableListStore>((set) => ({
  tables: [],
  loading: false,
  error: null,
  clearTableList: () => set({tables: []}),
  fetchTableList: async () => {
    set({ loading: true, error: null });
    try {
      const res = await fetch(`/api/tables`);

      if (!res.ok) {
        throw new Error(`Failed to fetch table: ${res.status}`);
      }

      const data = await res.json();
      set({ tables: data, loading: false });
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      set({ error: err.message ?? "Unknown error", loading: false });
    }
  },
}));
