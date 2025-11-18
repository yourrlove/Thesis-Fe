"use client";
import { ArrowUpIcon, CirclePlus, FileUp, CircleX, X } from "lucide-react";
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
import { chatBotStore } from "@/lib/stores/chat-bot.store";

interface Message {
  message: string;
  sender: "user" | "bot";
}

export default function ChatBotPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isAvailable, setIsAvailable] = useState(true);
  const [attachedFiles, setAttachedFiles] = useState<File[]>([]);
  const { isOpen, open, close } = chatBotStore();

  const handleSendMessage = async () => {
    if (inputValue.trim()) {
      setMessages([...messages, { message: inputValue, sender: "user" }]);
      setInputValue("");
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
    setAttachedFiles((prev) => [...prev, file]);
  };

  const removeFile = (index: number) => {
    setAttachedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="flex flex-col h-full w-full items-center justify-between p-2">
      <div className="mb-8 flex flex-row items-center justify-between w-full">
        <h1 className="text-2xl font-bold">ChatBot</h1>

        <button className="hover:bg-[#444] rounded-full mr-1" onClick={() => close()}>
          <X size={16} />
        </button>
      </div>
      {messages.length > 0 && <MessageChat messages={messages} />}
      <FilePicker ref={filePickerRef} onFileSelect={handleFileSelect} />
      <div className="flex flex-col bottom-2 p-2 w-full transition-all duration-300 bg-neutral-900 rounded-2xl border border-[#383838]">
        <div className="flex flex-wrap gap-2 max-w-[50%]">
          {attachedFiles.map((file, index) => (
            <div
              key={index}
              className="flex flex-row items-center gap-1 px-2 py-1 bg-[#333] text-white rounded-lg text-xs"
            >
              <FileUp />
              <span> {file.name}</span>
              <button
                onClick={() => removeFile(index)}
                className="p-1 hover:bg-[#444] rounded-full"
              >
                <CircleX size={16} />
              </button>
            </div>
          ))}
        </div>
        <InputGroup
          className="flex items-center h-[50px] border-none"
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
