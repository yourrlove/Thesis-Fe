import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface UIState {
  title: string;
  selectedTable: string | null;
}

const initialState: UIState = {
  title: "Dashboard",
  selectedTable: null,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setTitle: (state, action: PayloadAction<string>) => {
      state.title = action.payload;
    },
    selectTable: (state, action: PayloadAction<string | null>) => {
      state.selectedTable = action.payload;
    },
  },
});

export const { setTitle, selectTable } = uiSlice.actions;
export default uiSlice.reducer;
