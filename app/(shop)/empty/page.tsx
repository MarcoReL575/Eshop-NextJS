import { ShoppingCartIcon } from "lucide-react";
import Link from "next/link";

export default function EmptyPage() {
  return (
    <div className="w-full h-[600] items-center justify-center flex flex-col gap-y-4">
      <span className="border-2 rounded-full size-20 flex items-center justify-center">
        <ShoppingCartIcon size={40}/>
      </span>
      <p className="text-xl font-semibold">¡Ups, Tu Carrito está Vacío!</p>
      <Link href={'/'} className="text-xl text-blue-500 hover:border-b border-blue-500">
        Regresar
      </Link>
    </div>
  )
}
