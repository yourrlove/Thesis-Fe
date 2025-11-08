"use client";

import { useSelector } from "react-redux";
import { RootState } from "../store/store";


export default function TableLayout({ children }: { children: React.ReactNode }) {
  const title = useSelector((state: RootState) => state.ui.title);
  const selectedTable = useSelector((state: RootState) => state.ui.selectedTable);
  return (
    <div className="flex h-full flex-col md:flex-row md:overflow-hidden">
      <div className="grow">{children}</div>
        <div className="w-2/3 p-6">
        {selectedTable ? (
          <div>
            <h2 className="text-xl font-bold mb-2">{selectedTable}</h2>
            {/* You can render schema/data here */}
            <p>Showing data for <strong>{selectedTable}</strong></p>
          </div>
        ) : (
          <p className="text-gray-400 italic">Select a table to view details</p>
        )}
      </div>
    </div>
  );
}