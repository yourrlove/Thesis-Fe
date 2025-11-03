import SideBar from "../ui/components/side-bar";

export default function ChatBotLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-full flex-col overflow-hidden">
      <div className="flex-grow p-2 overflow-hidden">{children}</div>
    </div>
  );
}