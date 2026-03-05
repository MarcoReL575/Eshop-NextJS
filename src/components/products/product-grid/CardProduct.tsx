'use client';


import type { Product } from "@/src/interfaces/product-interfaces";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

interface Props {
    product: Product
}

export default function CardProduct({ product }: Props) {
    if(!product.images) return

    const images = product.images ?? [];
    const [displayImage, setDisplayImage] = useState( images[0] ?? 'imgs/placeholder.jpg' )
    const inStock = product.inStock > 0
    if (images.length === 0) return null;

  return (
    <article className={` rounded-lg overflow-hidden`}>
        <Link href={`/product/${product.slug}`}>
            <section>
                <Image 
                    alt={product.title}
                    src={`/products/${displayImage}`}
                    width={100}
                    height={100}
                    className="w-full object-cover rounded-xl"
                    onMouseEnter={() => images[1] && setDisplayImage(images[1])}
                    onMouseLeave={() => setDisplayImage(images[0])}
                />
            </section>
            <section className="flex flex-col space-y-2 mt-2">
                <h2>{product.title}</h2>
                <span className="text-sm">Stcok: {product.inStock}</span>
                <span className="text-xl font-semibold">${product.price}</span>
                {
                    !inStock && <span className="text-red-500">No disponible por el momento</span> 
                }
            </section>
        </Link>
    </article>
  )
}
