import Link from "next/link";

interface Props {
    href: string;
    icon: React.ReactNode;
    title: string;
}

export default function ItemNavLink({ href, icon, title }: Props) {
  return (
    <Link href={href} className="flex items-center p-2 gap-x-4 hover:bg-gray-100 rounded transition-all">
        {icon}
        <span>{title}</span>
    </Link>
  )
}
