"use client";


export default function TableLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-full flex-col overflow-hidden bg-[#191919]">
      <div className="grow overflow-hidden">{children}</div>
    </div>
  );  
}