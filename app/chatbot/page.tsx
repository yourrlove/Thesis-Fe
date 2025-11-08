"use client";
import { ArrowUpIcon, CirclePlus } from "lucide-react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";

import { useRef, useState } from "react";

import { Spinner } from "@/components/ui/spinner";
import { sendMessage } from "@/lib/query/route";
import MessageChat from "@/components/ui/message";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { FilePicker } from "@/components/ui/file-picker";

interface Message {
  message: string;
  sender: "user" | "bot";
}

export default function ChatBotPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isOpen, setIsOpen] = useState(true);
  const [isAvailable, setIsAvailable] = useState(true);

  const handleSendMessage = async () => {
    if (inputValue.trim()) {
      setMessages([...messages, { message: inputValue, sender: "user" }]);
      setInputValue("");
      setIsOpen(false);
      setIsAvailable(false);
      const data = await sendMessage(inputValue);
      console.log("Received data from sendMessage:", data["data"]);
      handleBotResponse(data["data"]);
      setIsAvailable(true);
    }
  };

  const handleBotResponse = (response: string) => {
    setMessages((prevMessages) => [
      ...prevMessages,
      { message: response, sender: "bot" },
    ]);
  };

  const filePickerRef = useRef<{ open: () => void }>(null);

  const handleFileSelect = (file: File) => {
    console.log("Selected file from parent:", file);
    // upload file or process it here
  };

  return (
    <div className="flex flex-col h-full w-full items-center justify-between">
      {isOpen && (
        <div className="mb-8 flex flex-col items-center space-y-2">
          <h1 className="text-2xl font-bold">ChatBot</h1>
          <p className="text-sm text-muted-foreground">
            Ask questions and get answers.
          </p>
        </div>
      )}
      {messages.length > 0 && <MessageChat messages={messages} />}
      <FilePicker ref={filePickerRef} onFileSelect={handleFileSelect} />
      <div className="fixed bottom-2 left-64 right-2 transition-all duration-300 bg-neutral-900 rounded-2xl border border-[#383838]">
        <InputGroup
          className="flex items-center h-[50px] border border-[#383838] rounded-2xl px-2"
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey && isAvailable) {
              e.preventDefault();
              handleSendMessage();
            }
          }}  
        >
          <InputGroupAddon align="inline-start">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <InputGroupButton className="rounded-full" size="icon-xs">
                  <CirclePlus />
                </InputGroupButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="[--radius:0.95rem] bg-[#222222] border border-[#383838] text-white"
              >
                <DropdownMenuItem onClick={() => filePickerRef.current?.open()}>
                  Upload File
                </DropdownMenuItem>
                <DropdownMenuItem>Attach File</DropdownMenuItem>
                <DropdownMenuItem>Voice</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </InputGroupAddon>

          <InputGroupInput
            className="flex-1 bg-transparent border-0 focus-visible:ring-0 focus-visible:outline-none text-white placeholder:text-neutral-500"
            placeholder="Ask, Search or Chat..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />

          <InputGroupAddon align="inline-end">
            <InputGroupButton
              variant="default"
              className="rounded-full outline outline-[#383838] hover:bg-neutral-800"
              size="icon-xs"
              onClick={handleSendMessage}
              disabled={!isAvailable}
            >
              {!isAvailable ? <Spinner className="h-4 w-4" /> : <ArrowUpIcon />}
              <span className="sr-only">Send</span>
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </div>
    </div>
  );
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function formatBotResponse(data: any) {
  let result = "";
  if (Array.isArray(data) && data.length > 0) {
    result += "**Results:**\n";
    for (const item of data) {
      // Join key-value pairs into readable lines
      const line = Object.entries(item)
        .map(([key, value]) => `**${key}:** ${value}`)
        .join("  |  ");
      result += `${line}\n`;
    }
  }

  return result.trim();
}
