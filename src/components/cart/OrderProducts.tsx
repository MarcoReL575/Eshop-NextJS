'use client'
import { useCartStore } from "@/src/store/cartStore"
import ArticleInCart from "./ArticleInCart"
import type { AddressUser } from "@/src/interfaces/address"
import { placeOrder } from "@/src/actions/order/placeOrder"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "react-toastify"

interface Props {
    address?: AddressUser | null
}

export default function OrderProducts( { address }: Props ) {

    const cartProducts = useCartStore((state) => state.cart)
    const productsToOrder = cartProducts.map ( (product)=> ({
        productId: product.id,
        quantity: product.qunatity,
        size: product.size
    }));

  return (
    <div className="flex flex-col gap-y-4">
        {
            cartProducts.map((product)=> (
                <ArticleInCart key={product.slug} product={product} editCart={false} />
            ))
        }
    </div>
  )
}
