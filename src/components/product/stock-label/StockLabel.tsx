'use client'

import { getProductBySlug } from "@/src/actions/product/get-product-by-slug";
import { getStockBySlug } from "@/src/actions/product/get-stock-by-slug";
import type { Metadata, ResolvingMetadata } from "next";
import { useEffect, useState } from "react";

interface Props {
    slug: string;
}

interface PropsMetadata {
    params: Promise<{ slug: string }>
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export async function generateMetadata(
    { params, searchParams }: PropsMetadata,
    parent: ResolvingMetadata
 ): Promise<Metadata> {

    const slug = (await params).slug
    // fetch post information
    const product = await getProductBySlug(slug);
    
    return {
        title: product?.title?? 'Producto no encontrado',
        description: product?.description ?? '',
        openGraph: {
            title: product?.title?? 'Producto no encontrado', 
            description: product?.description ?? '',
            images: [`/products/${product?.images[1]}`]
        }
    }
}


export default function StockLabel({ slug }: Props) {
    const [ stock, setSotck ] = useState(0)
    const [ isLoading, setIsLoading ] = useState(true)

    useEffect(()=> {
        getStock()
    }, []);

    const getStock = async()=> {
        const inStock = await getStockBySlug(slug)
        console.log(`Stock de Producto: ${stock}`)
        setSotck(inStock)
        setIsLoading(false)
    }

  return (
    <>
        {
           !isLoading 
            ?<h2 className="text-xl font-semibold">
                Stock: { stock }
            </h2>
            :<h2 className="h-8 py-2 px-10 bg-amber-700 animate-pulse "/>
        }
    </>
  )
}
 