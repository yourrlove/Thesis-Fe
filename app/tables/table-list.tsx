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

import { Table2, Ellipsis } from "lucide-react";
import { useEffect, useState } from "react";
import { tableStore } from "@/lib/stores/table-store";
import { cn } from "@/lib/utils";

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
  const [tables, setTables] = useState<NeonSchema[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTables() {
      try {
        const res = await fetch("/api/tables");
        const data = await res.json();
        setTables(data["tables"]);
        setLoading(false);
      } catch (err) {
        console.error("Failed to load tables:", err);
      }
    }
    fetchTables();
  }, []);

  return (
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
  );
}
