import { Button } from "@/components/ui/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Search, RefreshCcw, Plus } from "lucide-react";
import TableList from "./table-list";
import TableDetail from "./table-detail";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";

export default async function TablesPage() {
  return (
    <ResizablePanelGroup
      direction="horizontal"
      className="h-full max-w-full md:min-w-[450px]"
    >
      <ResizablePanel defaultSize={25} maxSize={35} minSize={30}>
        <TableList />
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel defaultSize={75} maxSize={75} minSize={30}>
          <TableDetail />
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
