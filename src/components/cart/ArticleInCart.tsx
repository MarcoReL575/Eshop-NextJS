'use client'
import Image from "next/image"
import QuantitySelector from "../products/QuantitySelector"
import type { CartProduct, Product } from "@/src/interfaces/product-interfaces";
import Link from "next/link";
import { useCartStore } from "@/src/store/cartStore";
import DeleteProductButton from "./DeleteProductButton";
import { ProductImage } from "../product/image/ProductImage";


interface Props{
    product: CartProduct;
    editCart?: boolean;
}

export default function ArticleInCart({ product, editCart= true }: Props) {

    const updateQuantity = useCartStore((state)=> state.updateQuantity)

  return (
    <article className="grid grid-cols-3 border items-center rounded-xl w-fi max-w-xl overflow-hidden h-fit">
        <div className="flex items-start justify-start">
            <ProductImage
                alt={product.title}
                src={product.image}
                width={100}
                height={100}
                className="h-30 w-full object-contain"
            />
        </div>
        <section className="flex flex-col justify-around h-full">
           <Link href={`/product/${product.slug}`} className="hover:underline cursor-pointer">
             <h1 className="text-sm">{product.title}</h1>
           </Link>
            { 
                editCart 
                ?<QuantitySelector  onQuantityChanged={ qunatity => updateQuantity( product, qunatity)} qunatity={product.qunatity} /> 
                :<div className="flex flex-col">
                    <span className="font-semibold text-xs">Total: {product.qunatity} Artículos</span>
                    <span className="font-bold text-sm">Subtotal: ${product.price * 3}</span>
                </div>
            }
        </section>
        <section className="flex flex-col items-center justify-around h-full">
            <span className="text-xl font-semibold">${product.price}</span>
           {
                editCart &&(
                    <DeleteProductButton currentPtoduct={product} />
                )
           }
        </section>
    </article>
  )
}
