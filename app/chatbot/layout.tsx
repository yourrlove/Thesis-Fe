import SideBar from "../../../../fe-thesis/app/ui/components/side-bar";

export default function ChatBotLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-full flex-col overflow-hidden">
      <div className="grow p-2 overflow-hidden">{children}</div>
    </div>
  );
}