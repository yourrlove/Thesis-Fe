import type { Metadata } from "next";
import "./globals.css";
import NavBar from "@/components/ui/nav-bar";
import SideBar from "@/components/ui/side-bar";
import "../envConfig.ts";
import { Toaster } from "@/components/ui/sonner";
import { Bot } from "lucide-react";
import { Button } from "@/components/ui/button";
import ChatBotPage from "./chatbot/page";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import ClientLayoutWrapper from "./client-wrapper";

export const metadata: Metadata = {
  title: "NeosFusion",
  description: "Frontend application for Thesis project",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html lang="en">
      <body className="bg-[#222222] text-white" cz-shortcut-listen="true">
        <main className="flex min-h-screen flex-col w-full h-screen overflow-hidden">
          <ClientLayoutWrapper> {children} </ClientLayoutWrapper>
          <Toaster />
        </main>
      </body>
    </html>
  );
}
