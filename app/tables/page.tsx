import { Button } from "@/components/ui/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Search, RefreshCcw, Plus } from "lucide-react";
import TableList from "./table-list";
import TableDetail from "./table-detail";

export default async function TablesPage() {

  return (
    <div className="flex h-full w-full flex-row">
      <div className="flex h-full flex-col w-80 justify-start bg-[#191919] border-r border-solid border-[#383838] px-4 py-4">
        <p className="text-white text-2xl font-semibold mb-4">Tables</p>
        <div className="flex h-auto w-full gap-1 mb-4">
          <InputGroup className="h-full">
            <InputGroupInput placeholder="Search..." />
            <InputGroupAddon>
              <Search />
            </InputGroupAddon>
            {/* <InputGroupAddon align="inline-end">12 results</InputGroupAddon> */}
          </InputGroup>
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
        <TableList />
      </div>
      <div className="flex flex-col w-full">
        <TableDetail />
      </div>
    </div>
  );
}
