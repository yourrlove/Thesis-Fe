"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { ChevronDown } from "lucide-react";
import { CodeiumEditor } from "@codeium/react-code-editor";
import {
  Dropzone,
  DropzoneContent,
  DropzoneEmptyState,
} from "@/components/ui/shadcn-io/dropzone";
import { useState } from "react";
import { DataTableDemo } from "./tablelist";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function ImportPage() {
  const [files, setFiles] = useState<File[] | undefined>();
  const handleDrop = (files: File[]) => {
    console.log(files);
    setFiles(files);
  };
  return (
    <div className="w-full bg-[#191919]">
        <ScrollArea className="w-full rounded-md p-6">
          <Dropzone
            accept={{ "file/*": [] }}
            maxFiles={10}
            maxSize={1024 * 1024 * 1024}
            minSize={1024}
            onDrop={handleDrop}
            onError={console.error}
            src={files}
            className="bg-[#222222] border-[#3b3b3b] hover:bg-[#383838] hover:text-[#ffffff]"
          >
            <DropzoneEmptyState />
            <DropzoneContent />
          </Dropzone>

          <DataTableDemo />
        </ScrollArea>
    </div>
  );
}
