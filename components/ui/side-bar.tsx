import { Separator } from "./separator";
import SideLinks from "./side-links";
import { PanelLeftClose } from "lucide-react";

export default function SideBar() {
  return (
    <div className="flex h-auto flex-col w-55 justify-between bg-[#222222] border-r border-solid border-[#383838]">
      <div className="flex h-auto grow flex-row justify-between space-x-2 md:flex-col md:space-x-0 md:space-y-2">
        <SideLinks />
        <div className="hidden h-auto w-full grow rounded-md md:block"></div>
        <Separator className="bg-[#383838] mb-1" />
        <div className="flex items-center justify-center p-2 py-1">
          <button className="flex h-10 w-12 grow items-center justify-center gap-2 rounded-md text-sm font-medium hover:bg-[#383838]">
            <PanelLeftClose size={20} />
            <div className="hidden md:block text-[#afafaf]">Collapse Menu</div>
          </button>
        </div>
      </div>
    </div>
  );
}
