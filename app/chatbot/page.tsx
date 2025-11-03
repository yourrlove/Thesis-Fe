"use client";

import {
  IconBrandGithubCopilot,
} from "@tabler/icons-react";
import { ArrowUpIcon } from "lucide-react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import MessageChat from "../ui/components/message";
import { useState } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";


interface Message {
  message: string;
  sender: "user" | "bot";
}

export default function ChatBotPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isOpen, setIsOpen] = useState(true);
  

  const handleSendMessage = () => {
    if (inputValue.trim()) {
      setMessages([...messages, { message: inputValue, sender: "bot" }]);
      setInputValue("");
      setIsOpen(false);
    }
  };
  
  const handleBotResponse = (response: string) => {
    setMessages((prevMessages) => [
      ...prevMessages,
      { message: response, sender: "bot" },
    ]);
  };

  return (
    <div className="flex flex-col h-full w-full items-center justify-between">
      {isOpen && (
        <div className="mb-8 flex flex-col items-center space-y-2">
          <IconBrandGithubCopilot className="h-10 w-10 text-blue-500" />
          <h1 className="text-2xl font-bold">ChatBot</h1>
          <p className="text-sm text-muted-foreground">
            Ask questions and get answers.
          </p>
        </div>
      )}
      {messages.length > 0 && (
        <ScrollArea className="h-[75vh] w-full whitespace-nowrap">
          {messages.map(({ message, sender }, index) => (
            <div
              key={index}
              className={`flex w-full mb-2 animate-[slideUp_0.3s_ease-out] ${
                sender === "user" ? "justify-end" : "justify-start"
              }`}
              style={{
                animationFillMode: "forwards",
                animationDelay: `${index * 0.1}s`,
              }}
            >
              <MessageChat messages={[message]} sender={sender} />
            </div>
          ))}
        </ScrollArea>
      )}

      <div className="fixed bottom-2 left-64 right-2 z-[100] transition-all duration-300 bg-neutral-900 rounded-2xl border-[#383838]">
        <InputGroup className="h-[50px] border-[#383838]  ">
          <InputGroupInput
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
            >
              <ArrowUpIcon />
              <span className="sr-only">Send</span>
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </div>
    </div>
  );
}
