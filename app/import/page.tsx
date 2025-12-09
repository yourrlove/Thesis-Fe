import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";

import {
  ChevronDown,
  ChevronLeft,
  ListFilter,
  PanelLeftClose,
  Plus,
  RefreshCcw,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { CodeiumEditor } from "@codeium/react-code-editor";

export default function ImportPage() {
  return (
    <ResizablePanelGroup
      direction="horizontal"
      className="h-full max-w-full md:min-w-[450px]"
    >
      <ResizablePanel defaultSize={15} maxSize={15} minSize={15}>
        <div className="flex h-full flex-col w-full justify-start bg-[#191919] px-2 py-4">
          <p className="text-white text-2xl font-semibold mb-4">Tables</p>
          <div className="flex h-auto w-full gap-1 mb-4">
            <Button
              variant="outline"
              size="icon"
              className="bg-[#222222] hover:bg-[#383838] hover:text-[#ffffff] h-full"
            >
              <RefreshCcw />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="bg-[#222222] hover:bg-[#383838] hover:text-[#ffffff] h-full"
            >
              <Plus />
            </Button>
          </div>
        </div>
      </ResizablePanel>
      <ResizableHandle className="bg-[#383838]" />
      <ResizablePanel>
        <div className="w-full bg-[#191919]">
          <div className="w-full overflow-x-auto whitespace-nowrap">
            <div className="flex flex-row items-start p-4 gap-x-2 border-b border-[#383838]">
              <p>File&apos;s name</p>
              <Button
                variant="outline"
                className="bg-[#222222] hover:bg-[#383838] hover:text-[#ffffff] border-[#8c8c8c] text-[#cec7bf]"
              >
                Save
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    className="bg-[#222222] hover:bg-[#383838] hover:text-[#ffffff] text-[#cec7bf] border-[#8c8c8c]"
                  >
                    Files <ChevronDown />
                  </Button>
                </DropdownMenuTrigger>
              </DropdownMenu>
            </div>
            <div className="h-full w-full">
              <CodeiumEditor language="python" theme="vs-dark" height={881} />
            </div>
          </div>
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
