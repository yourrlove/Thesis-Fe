import type { Metadata } from "next";
import "./globals.css";
import NavBar from "@/components/ui/nav-bar";
import SideBar from "@/components/ui/side-bar";
import "../envConfig.ts";
import { Toaster } from "@/components/ui/sonner";
import { Bot } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Thesis FE",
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
        <main className="flex min-h-screen flex-col">
          <NavBar />
          <div className="flex flex-1">
            <SideBar />
            <div className="flex-1">
              {children}
              <div className="fixed bottom-6 right-6 z-50">
                <Button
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
                    hover:bg-white
                  "
                >
                  <Bot />
                </Button>
              </div>
            </div>
          </div>
          <Toaster />
        </main>
      </body>
    </html>
  );
}
