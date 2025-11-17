"use client";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Spinner } from "@/components/ui/spinner";

import { Table2, Ellipsis, Plus, RefreshCcw, Search } from "lucide-react";
import { useEffect } from "react";
import { tableStore } from "@/lib/stores/table-store";
import { cn } from "@/lib/utils";
import { tableListStore } from "@/lib/stores/table-list-store";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Button } from "@/components/ui/button";

export interface NeonSchema {
  schema: string;
  name: string;
  columns: { name: string; data_type: string }[];
}

export interface NeonSchemaResponse {
  schemas: NeonSchema[];
}

export default function TableList() {
  const { table, setTable } = tableStore();
  const { tables, loading, fetchTableList } = tableListStore();

  useEffect(() => {
    fetchTableList();
  }, [fetchTableList]);

  return (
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
          onClick={() => fetchTableList()}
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
      <ScrollArea className="h-120 w-full rounded-md">
        {loading ? (
          <Spinner className="m-auto mt-10" />
        ) : (
          tables.map((item, index) => (
            <Item
              key={index}
              className={cn(
                "mb-1 cursor-pointer hover:bg-[#383838] group transition-colors",
                item?.name === table?.name && "bg-[#383838]"
              )}
              size="sm"
              onClick={() => setTable(item)}
            >
              <ItemMedia>
                <Table2 />
              </ItemMedia>
              <ItemContent>
                <ItemTitle className="text-sm text-[#afafaf]">
                  {item.name}
                </ItemTitle>
              </ItemContent>
              <ItemActions className="invisible group-hover:visible">
                <Ellipsis />
              </ItemActions>
            </Item>
          ))
        )}
      </ScrollArea>
    </div>
  );
}
