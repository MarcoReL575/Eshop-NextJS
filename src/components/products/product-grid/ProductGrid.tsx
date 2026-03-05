

import type { Product } from "@/src/interfaces/product-interfaces"
import CardProduct from "./CardProduct"

interface Props {
    products: Product[]
}

export default function ProductGrid({ products }: Props) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
        {
            products.map((product)=> (
                <CardProduct key={product.slug} product={product}/>
            ))
        }
        
    </div>
  )
}
