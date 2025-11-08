import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/ui/nav-bar";
import SideBar from "@/components/ui/side-bar";
import '../envConfig.ts'
import Providers from "./store/Providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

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
        <Providers>
        <main className="flex min-h-screen flex-col">
          <NavBar />
          <div className="flex flex-1">
            <SideBar />
            <div className="flex-1">{children}</div>
          </div>
        </main>
        </Providers>
      </body>
    </html>
  );
}
