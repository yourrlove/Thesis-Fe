import {
  UserGroupIcon,
  HomeIcon,
  DocumentDuplicateIcon,
  TableCellsIcon,
  ChatBubbleLeftRightIcon
  
} from '@heroicons/react/24/outline';

// Map of links to display in the side navigation.
// Depending on the size of the application, this would be stored in a database.
const links = [
  { name: 'Dashboard', href: '/dashboard', icon: HomeIcon },
  { name: 'Tables', href: '/tables', icon: TableCellsIcon },
  { name: 'Import', href: '/import', icon: DocumentDuplicateIcon },
  { name: 'ChatBot', href: '/chatbot', icon: ChatBubbleLeftRightIcon },
];

export default function SideLinks() {
  return (
    <>
      {links.map((link) => {
        const LinkIcon = link.icon;
        return (
          <a
            key={link.name}
            href={link.href}
            className="flex h-[48px] grow items-center justify-center gap-2 rounded-md p-3 text-sm text-[#afafaf] font-medium hover:bg-sky-100 hover:text-blue-600 md:flex-none md:justify-start md:p-2 md:px-3"
          >
            <LinkIcon className="w-6" />
            <p className="hidden md:block">{link.name}</p>
          </a>
        );
      })}
    </>
  );
}
