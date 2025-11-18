"use client";
import {
  ColumnDef,
  ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  RowData,
  SortingState,
  useReactTable,
  VisibilityState,
} from "@tanstack/react-table";

import { tableStore } from "@/lib/stores/table-store";
import { useEffect, useState } from "react";

import { Checkbox } from "@/components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import {
  PanelLeftClose,
  SlidersHorizontal,
  ListFilter,
  Plus,
  ChevronLeft,
  ChevronRight,
  RefreshCcw,
  Ellipsis,
} from "lucide-react";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "sonner";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function TableDetail() {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = useState({});
  const { table, data, loading, error, fetchTable } = tableStore();

  useEffect(() => {
    if (table?.name) fetchTable(table.name);
  }, [table?.name, fetchTable]);

  useEffect(() => {
    if (error)
      toast.error("Failed to load data", {
        duration: 2000,
        description: `Fail to get data from table ${table?.name}`,
      });
  }, [error, table?.name]);

  const columns: ColumnDef<RowData>[] = [];

  columns.push({
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  });

  // Other dynamic columns
  if (data.length > 0) {
    Object.keys(data[0]).forEach((key) => {
      columns.push({
        accessorKey: key,
        header: key,
        cell: ({ getValue }) => {
          const value = getValue();
          return value === null || value === undefined ? "" : String(value);
        },
      });
    });
  }

  const constructedTable = useReactTable({
    data,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
    },
  });

  return (
    <div className="w-full bg-[#191919]">
      {table && (
        <>
          <div className="w-full overflow-x-auto whitespace-nowrap">
            <div className="flex flex-row items-start p-2 gap-x-2">
              <Button
                variant="outline"
                size="icon"
                className="bg-[#222222] hover:bg-[#383838] hover:text-[#ffffff] border-[#8c8c8c] text-[#cec7bf]"
              >
                <PanelLeftClose />
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    className="bg-[#222222] hover:bg-[#383838] hover:text-[#ffffff] text-[#cec7bf] border-[#8c8c8c]"
                  >
                    Columns <SlidersHorizontal />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="start"
                  className="[--radius:0.5rem] bg-[#222222] border text-white border-[#8c8c8c]"
                >
                  {constructedTable
                    .getAllColumns()
                    .filter((column) => column.getCanHide())
                    .map((column) => {
                      return (
                        <DropdownMenuCheckboxItem
                          key={column.id}
                          checked={column.getIsVisible()}
                          onCheckedChange={(value) =>
                            column.toggleVisibility(!!value)
                          }
                        >
                          {column.id}
                        </DropdownMenuCheckboxItem>
                      );
                    })}
                </DropdownMenuContent>
              </DropdownMenu>
              <Button
                variant="outline"
                className="bg-[#222222] hover:bg-[#383838] hover:text-[#ffffff] text-[#cec7bf] border-[#8c8c8c]"
              >
                <ListFilter /> Filters
              </Button>
              <Button
                variant="outline"
                className="text-[#383838] hover:bg-gray-300 border-[#8c8c8c]"
              >
                <Plus /> Add record
              </Button>
              <div className="flex flex-row ml-auto justify-start">
                <Button
                  variant="outline"
                  className="bg-[#222222] hover:bg-[#383838] hover:text-[#cec7bf] text-[#cec7bf] rounded-r-none border-[#8c8c8c] "
                >
                  <ChevronLeft />
                </Button>
                <Input
                  type="number"
                  className="w-14 text-center text-[#cec7bf] rounded-none bg-[#222222] hover:bg-[#383838] hover:text-[#cec7bf] border-[#8c8c8c]  [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                  placeholder="LIM"
                  onKeyDown={(e) => {
                    // prevent invalid characters like e, +, -, .
                    if (["e", "E", "+", "-", "."].includes(e.key)) {
                      e.preventDefault();
                    }
                  }}
                  min={1}
                />
                <Input
                  type="number"
                  className="w-14 text-center text-[#cec7bf] rounded-none bg-[#222222] hover:bg-[#383838] hover:text-[#cec7bf] border-[#8c8c8c] [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                  placeholder="OFF"
                  onKeyDown={(e) => {
                    // prevent invalid characters like e, +, -, .
                    if (["e", "E", "+", "-", "."].includes(e.key)) {
                      e.preventDefault();
                    }
                  }}
                  min={0}
                />
                <Button
                  variant="outline"
                  className="bg-[#222222] text-[#cec7bf] hover:text-[#cec7bf] hover:bg-[#383838] rounded-l-none border-[#8c8c8c] "
                >
                  <ChevronRight />
                </Button>
                <Button
                  variant="outline"
                  className="bg-[#222222] text-[#cec7bf] hover:bg-[#383838] ml-2 border-[#8c8c8c]"
                  onClick={() => fetchTable(table.name)}
                >
                  <RefreshCcw />
                </Button>
                <Button
                  variant="outline"
                  className="bg-[#222222] text-[#cec7bf] hover:bg-[#383838] ml-2 border-[#8c8c8c]"
                >
                  <Ellipsis />
                </Button>
              </div>
            </div>
          </div>

          <Table className="mt-3">
            <TableHeader>
              {!loading &&
                constructedTable.getHeaderGroups().map((headerGroup) => (
                  <TableRow key={headerGroup.id}>
                    {headerGroup.headers.map((header) => {
                      return (
                        <TableHead
                          key={header.id}
                          className="text-[#555555] [&:has([role=checkbox])]:text-center border border-[#383838] justify-center "
                        >
                          {header.isPlaceholder
                            ? null
                            : flexRender(
                                header.column.columnDef.header,
                                header.getContext()
                              )}
                        </TableHead>
                      );
                    })}
                  </TableRow>
                ))}
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell
                    colSpan={columns.length}
                    className="h-24 text-center"
                  >
                    <div className="flex justify-center items-center space-x-2">
                      <Spinner />
                    </div>
                  </TableCell>
                </TableRow>
              ) : constructedTable.getRowModel().rows?.length ? (
                constructedTable.getRowModel().rows.map((row) => (
                  <TableRow
                    key={row.id}
                    data-state={row.getIsSelected() && "selected"}
                    className="data-[state=selected]:bg-[#222222] hover:bg-[#222222]"
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell
                        key={cell.id}
                        className="[&:has([role=checkbox])]:text-center text-[#cec7bf] border border-[#383838]"
                      >
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={columns.length}
                    className="h-24 text-center"
                  >
                    No results.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </>
      )}
    </div>
  );
}
