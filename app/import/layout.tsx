"use client";


export default function ImportLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col overflow-hidden bg-[#191919] w-full h-full">
      <div className="grow overflow-hidden h-full">{children}</div>
    </div>
  );  
}