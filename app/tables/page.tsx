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
        <TableList />
      <div className="flex flex-col w-full">
        <TableDetail />
      </div>
    </div>
  );
}
