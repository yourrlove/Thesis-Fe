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
      <ResizablePanel defaultSize={20} maxSize={30} minSize={20}>
        <TableList />
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel defaultSize={75} maxSize={100} minSize={30}>
          <TableDetail />
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
