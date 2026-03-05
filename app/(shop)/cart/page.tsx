'use client'
import ArticleInCart from "@/src/components/cart/ArticleInCart"
import OrderCart from "@/src/components/cart/OrderCart"
import { useCartStore } from "@/src/store/cartStore"
import { useEffect, useState } from "react"


export default function CartPage() {
  const [loaded, setLoaded] = useState(false)
  const productsInCart = useCartStore((state)=> state.cart)

  useEffect(()=> {
    setLoaded(true)
  },[]);

  if(!loaded) {
    return <p>Loading...</p>
  }

  return (
    <section className='w-full gap-4 flex flex-col md:flex-row'>
      <div className="flex flex-col gap-y-4">
        {
          productsInCart.map((product)=> (
            <ArticleInCart key={`${product.slug}-${product.size}`} product={product} />
          ))
        }
      </div>
      <div className="bg-white w-full max-w-lg h-fit mx-auto p-4 rounded-lg shadow-lg space-y-2">
        <OrderCart />
      </div>
    </section>
  )
}
