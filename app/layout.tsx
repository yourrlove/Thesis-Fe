import "@/app/ui/global.css";
import { inter } from "@/app/ui/fonts";
import NavBar from "./ui/components/nav-bar";
import SideBar from "./ui/components/side-bar";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#222222] text-white">
        <main className="flex min-h-screen flex-col">
          <NavBar />
          <div className="flex flex-1">
            <SideBar />
            <div className="flex-1 p-4">{children}</div>
          </div>
        </main>
      </body>
    </html>
  );
}
