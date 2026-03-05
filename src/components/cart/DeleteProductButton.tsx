'use client'
import type { CartProduct } from "@/src/interfaces/product-interfaces";
import { useCartStore } from "@/src/store/cartStore";
import { TrashIcon } from "lucide-react";

export default function DeleteProductButton({currentPtoduct}: {currentPtoduct: CartProduct}) {

    const deleteProductInCart = useCartStore((state)=> state.deleteProductInCart)

  return (
    <button 
        className="flex items-center justify-center bg-red-500 text-white hover:bg-red-400 cursor-pointer p-2 rounded-lg text-sm gap-x-1"
        onClick={()=> deleteProductInCart(currentPtoduct)}
    >
        <TrashIcon size={15} />
        <span> Borrar</span>
    </button>
  )
}
