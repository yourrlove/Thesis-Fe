import { Skeleton } from "@/components/ui/skeleton";
import { Table2 } from "lucide-react";

export function SkeletonTableItem() {
  return (
    <div className="flex flex-row space-x-2 items-center p-4">
      <Table2 />
      <div className="flex flex-col space-y-2">
        <Skeleton className="h-3 w-[180px] rounded-xs" />
        <Skeleton className="h-1 w-[180px] rounded-xs" />
      </div>
    </div>
  );
}
export function SkeletonListTables() {
  return (
    <div className="flex flex-col w-full h-full space-y-2">
      {Array.from({ length: 5 }).map((_, i) => (
        <SkeletonTableItem key={i} />
      ))}
    </div>
  );
}
