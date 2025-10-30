import SideBar from "../ui/components/side-bar";

export default function ChatBotLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-full flex-col md:flex-row md:overflow-hidden">
      <div className="flex-grow p-2 md:overflow-y-auto md:p-12">{children}</div>
    </div>
  );
}