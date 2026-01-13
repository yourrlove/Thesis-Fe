import { Button } from "./button";

export default function NavBar() {
  return (
    <div className="flex h-16 w-full items-center justify-between bg-[#222222] border-b border-solid border-[#383838] px-8">
      <div className="flex flex-row justify-between items-center gap-4">
        <Button variant="ghost" className="p-0">
          <img src="/icon.png" alt="App logo" className="h-10 w-auto" />
        </Button>
        <div className="text-white text-lg font-semibold">NeosFusion</div>
      </div>

      <div>
        <button className="text-gray-300 hover:text-white hover:border-white border-2 border-solid border-gray-300 rounded-md">
          <img
            src="/favicon.ico"
            alt="App favicon"
            className="h-6 w-6 inline-block"
          />
        </button>
      </div>
    </div>
  );
}
