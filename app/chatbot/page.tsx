"use client";
import { ArrowUpIcon, CirclePlus, FileUp, X } from "lucide-react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from "@/components/ui/input-group";

import { useRef, useState } from "react";

import { Spinner } from "@/components/ui/spinner";
import MessageChat from "@/components/ui/message";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { FilePicker, FilePickerRef } from "@/components/ui/file-picker";
import { chatBotStore } from "@/lib/stores/chat-bot.store";
import { TypingIndicator } from "@/components/ui/typing-indicator";

interface Message {
  message: string | null;
  sender: "user" | "bot";
  loading: boolean;
}

export default function ChatBotPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isAvailable, setIsAvailable] = useState(true);
  const [attachedFiles, setAttachedFiles] = useState<File[]>([]);
  const { loading, sendMessage, close } = chatBotStore();

  const handleSendMessage = async () => {
    if (inputValue.trim()) {
      // 1. Add user message + bot placeholder in a single state update
      setMessages((prevMessages) => [
        ...prevMessages,
        { message: inputValue, sender: "user", loading: false },
        { message: "", sender: "bot", loading: true },
      ]);

      setInputValue("");
      setIsAvailable(false);

      try {
        // 2. Send the message and get bot response
        const botResponse = await sendMessage(inputValue);

        console.log("Received data from sendMessage:", botResponse);

        // 3. Update the bot placeholder with actual response
        setMessages((prevMessages) =>
          prevMessages.map((msg, idx) =>
            idx === prevMessages.length - 1 && msg.sender === "bot"
              ? { ...msg, message: botResponse, loading: false }
              : msg
          )
        );
      } catch (error) {
        console.error("Error sending message:", error);
        // Optionally update bot placeholder to show error
      } finally {
        setIsAvailable(true);
      }
    }
  };

  const filePickerRef = useRef<FilePickerRef>(null)


  const handleFileSelect = (files: File[]) => {
    setAttachedFiles([...attachedFiles, ...Array.from(files)])
  }
  
  const removeFile = (index: number) => {
    setAttachedFiles(attachedFiles.filter((_, i) => i !== index))
  }

  return (
    <div className="flex flex-col h-full w-full items-center justify-between p-2 ">
      <div className="mb-4 flex flex-row items-center justify-between w-full p-2 ">
        <h1 className="text-2xl font-bold">ChatBot</h1>

        <button
          className="hover:bg-[#444] rounded-full mr-1"
          onClick={() => close()}
        >
          <X size={16} />
        </button>
      </div>
      <div className="flex flex-col w-full h-auto max-h-[65vh] pb-4 p-2 mb-auto">
        {messages.length > 0 && <MessageChat messages={messages} />}
        {loading && <TypingIndicator />}
      </div>
      <InputGroup
        className="flex flex-col bottom-auto items-center border bg-[#121212] border-[#3b3b3b] z-1"
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey && isAvailable) {
            e.preventDefault();
            handleSendMessage();
          }
        }}
      >
        <FilePicker ref={filePickerRef} onFileSelect={handleFileSelect} />
        {attachedFiles.length > 0 && (
          <div className="flex flex-wrap gap-2 max-w-[50%] p-2 pb-0 mr-auto">
            {attachedFiles.map((file, index) => (
              <div
                key={index}
                className="group flex flex-row items-center gap-1 p-2 border border-[#343434]  bg-[#1b1b1b] rounded-lg text-xs text-white"
              >
                <FileUp size={14} />
                <span className="max-w-[120px] truncate">{file.name}</span>
                <button
                  onClick={() => removeFile(index)}
                  className="opacity-0 group-hover:opacity-100 transition-all text-gray-500"
                  aria-label="Remove file"
                >
                  <X size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
        <InputGroupTextarea
          placeholder="Ask, Search or Chat..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="p-2"
        />
        <InputGroupAddon align="block-end" className="p-2 h-[5vh]">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <InputGroupButton className="rounded-full" size="icon-sm">
                <CirclePlus size={60} />
              </InputGroupButton>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="[--radius:0.95rem] bg-[#222222] border border-[#383838] text-white"
            >
              <DropdownMenuItem
                className="focus:bg-[#383838] focus:text-white"
                onClick={() => filePickerRef.current?.click()}
              >
                Upload from computer
              </DropdownMenuItem>
              <DropdownMenuItem className="focus:bg-[#383838] focus:text-white">
                Attach From ...
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <InputGroupButton
            variant="default"
            className="ml-auto rounded-full outline outline-[#383838] hover:bg-neutral-800"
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
  );
}
