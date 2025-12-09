import {
  HomeIcon,
  DocumentDuplicateIcon,
  TableCellsIcon,  
} from '@heroicons/react/24/outline';

// Map of links to display in the side navigation.
// Depending on the size of the application, this would be stored in a database.
const links = [
  { name: 'Dashboard', href: '/dashboard', icon: HomeIcon },
  { name: 'Tables', href: '/tables', icon: TableCellsIcon },
  { name: 'Import', href: '/import', icon: DocumentDuplicateIcon }
];

export default function SideLinks() {
  return (
    <div className='px-6 py-4'>
      {links.map((link) => {
        const LinkIcon = link.icon;
        return (
          <a
            key={link.name}
            href={link.href}
            className="flex h-10 grow items-center justify-center gap-2 rounded-md text-sm text-[#afafaf] font-medium hover:bg-[#383838] md:flex-none md:justify-start md:p-2 md:px-2"
          >
            <LinkIcon className="w-6" />
            <p className="hidden md:block">{link.name}</p>
          </a>
        );
      })}
    </div>
  );
}
