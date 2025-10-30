export default function NavBar() {
  return (
    <div className="flex h-16 w-full items-center justify-between bg-[#222222] border-b border-solid border-[#383838] px-8">
      <div className="text-white text-lg font-semibold">My Application</div>
    <div>
        <button className="text-gray-300 hover:text-white hover:border-white border-2 border-solid border-gray-300 rounded-md">
            <img src="/favicon.ico" alt="App favicon" className="h-6 w-6 inline-block" />
        </button>
          </div>
        </div>
      );
    }
