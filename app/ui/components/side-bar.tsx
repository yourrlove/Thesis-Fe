import { ChevronLeftIcon } from "@heroicons/react/24/outline";
import SideLinks from "./side-links";

export default function SideBar() {
  return (
    <div className="flex h-auto flex-col w-60 justify-between bg-[#222222] border-r border-solid border-[#383838] pl-8 py-4">
      <h2 className="text-[#afafaf] text-sm font-semibold">Organization</h2>
      <div className="flex h-auto grow flex-row justify-between space-x-2 md:flex-col md:space-x-0 md:space-y-2">
        <SideLinks />
        <div className="hidden h-auto w-full grow rounded-md md:block"></div>
        <form>
          <button className="flex h-[48px] w-full grow items-center justify-center gap-2 rounded-md p-3 text-sm font-medium md:flex-none md:justify-start md:p-2 md:px-3">
            <ChevronLeftIcon className="w-6" />
            <div className="hidden md:block text-[#afafaf]">Collapse</div>
          </button>
        </form>
      </div>
    </div>
  );
}
