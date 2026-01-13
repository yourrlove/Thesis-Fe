import {
  HomeIcon,
  DocumentDuplicateIcon,
  TableCellsIcon,
} from "@heroicons/react/24/outline";
import { usePathname } from "next/navigation";

// Map of links to display in the side navigation.
// Depending on the size of the application, this would be stored in a database.
const links = [
  { name: "Bảng", href: "/tables", icon: TableCellsIcon },
  { name: "Nhập", href: "/import", icon: DocumentDuplicateIcon },
];

export default function SideLinks() {
  const pathname = usePathname();
  return (
    <div className="px-6 py-4">
      {links.map((link) => {
        const LinkIcon = link.icon;
        const isActive = pathname === link.href;
        return (
          <a
            key={link.name}
            href={link.href}
            className={`flex h-10 grow items-center justify-center gap-2 rounded-md text-sm font-medium 
              md:flex-none md:justify-start md:p-2 md:px-2
              ${
                isActive
                  ? "bg-[#383838] text-white"
                  : "text-[#afafaf] hover:bg-[#383838]"
              }
            `}
          >
            <LinkIcon className="w-6" />
            <p className="hidden md:block">{link.name}</p>
          </a>
        );
      })}
    </div>
  );
}
