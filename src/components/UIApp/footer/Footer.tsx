import { CopyrightIcon } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="flex w-full text-xs mb-10 justify-center items-center gap-x-10 px-10">

        <Link
            href={'/'}
            className="text-lg font-semibold"
        >
            <span>EShop |</span>
        </Link>
        <div className="flex gap-x-2 items-center justify-center">
            <span><CopyrightIcon /> </span>
            <span>{new Date().getFullYear()} Derechos Reservados</span>
            <span>Privacidad & Legad</span>
        </div>
    </footer>
  )
}
