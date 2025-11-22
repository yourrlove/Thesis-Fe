"use client";

import NavBar from "@/components/ui/nav-bar";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import SideBar from "@/components/ui/side-bar";
import { chatBotStore } from "@/lib/stores/chat-bot.store";
import ChatBotPage from "./chatbot/page";
import { Bot } from "lucide-react";
import { Button } from "@/components/ui/button";

import { ReactNode } from "react";

export default function ClientLayoutWrapper({ children }: { children: ReactNode }) {
  const { isOpen, open, close } = chatBotStore();
  return (
    <>
      <NavBar />
      <div className="flex flex-1 h-full">
        <SideBar />
        <ResizablePanelGroup direction="horizontal" className="h-full">
          <ResizablePanel
            defaultSize={isOpen ? 50 : 100}
            minSize={30}
            className="h-150"
          >
            {children}
          </ResizablePanel>

          {isOpen && (
            <>
              <ResizableHandle withHandle />
              <ResizablePanel defaultSize={30} maxSize={50} minSize={30} className="h-166">
                <ChatBotPage />
              </ResizablePanel>
            </>
          )}
        </ResizablePanelGroup>
      </div>
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={() => open()}
          hidden={!!isOpen}
          variant="outline"
          size="icon"
          className="
                    rounded-full 
                    cursor-pointer 
                    border 
                    border-[#3b3b3b]
                    bg-[#1e1e1e]
                    text-white
                    transition-all duration-200
                    hover:bg-white"
        >
          <Bot />
        </Button>
      </div>
    </>
  );
}
