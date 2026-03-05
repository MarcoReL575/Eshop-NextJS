'use client'
import { useCartStore } from "@/src/store/cartStore";
import { formatCurrency } from "@/src/utils/currencyFormat";
import { CheckCircleIcon } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function OrderCart() {
    const [loaded, setLoaded]= useState(false)
    const info = useCartStore((state)=> state.getSummaryInformation)
    const { impuesto, itemsInCart, subtotal, total } = info()

    useEffect(()=> {
        setLoaded(true)
    }, []);

    if (!loaded) return <p>Loading...</p>

  return (
    <>
        <h2 className='text-xl font-semibold my-4'>Resumen de Orden:</h2>
        <div className="w-full flex text-sm items-center justify-between">
            <p>No. Productos</p> 
            <p>{itemsInCart + ' '}{itemsInCart === 1? 'artículo': 'artículos'}</p>
        </div>
        <div className="w-full flex text-sm items-center justify-between">
            <p>Subtotal</p> 
            <p>{formatCurrency(subtotal)}</p>
        </div>
        <div className="w-full flex text-sm items-center justify-between">
            <p>Impuestos</p> 
            <p>{formatCurrency(impuesto)}</p>
        </div>
        <div className="w-full flex items-center justify-between text-xl font-semibold">
            <p className="">Total</p> 
            <p>{formatCurrency(total)}</p>
        </div>
        <Link 
            href='checkout/address'
            className="my-4 flex mt-10 items-center justify-center p-2 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-400 cursor-pointer gap-x-2 mx-auto"
        >
            <CheckCircleIcon />
            Realizar Compra 
        </Link>
    </>
  )
}
