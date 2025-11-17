
import { create } from 'zustand'
export interface NeonSchema {
  schema: string;
  name: string;
  columns: { name: string; data_type: string }[];
}

interface TableStore {
    table: NeonSchema | null;
    data: Array<Record<string, unknown>>;
    loading: boolean;
    error: string | null;
    //actions
    setTable: (table: NeonSchema) => void;
    clearTable: () => void;
    fetchTable: (name: string) => Promise<void>; 
}


export const tableStore = create<TableStore>((set) => ({
    table: null,
    loading: false,
    error: null,
    data: [],
    setTable: (table: NeonSchema) => set({ table }),
    clearTable: () => set({ table: null }),
    fetchTable: async (name: string) => {
      set({ loading: true, error: null });

      try {
        const res = await fetch(`/api/tables/${encodeURIComponent(name)}`);

        if (!res.ok) {
          throw new Error(`Failed to fetch table: ${res.status}`);
        }

        const data = await res.json();
        set({ data: data, loading: false });
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } catch (err: any) {
        set({ error: err.message ?? "Unknown error", loading: false, table: null, data: [] });
      }
    },
}));
