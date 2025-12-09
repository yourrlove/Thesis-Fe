
export default function ChatBotLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col w-full h-full overflow-hidden">
      <div className="grow overflow-hidden">{children}</div>
    </div>
  );
}