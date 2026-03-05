'use client'

import SelectedSizes from '../../products/SelectedSizes'
import QuantitySelector from '../../products/QuantitySelector'
import { ShoppingCartIcon } from 'lucide-react'
import { type Product, type ValidSizes } from '@/src/interfaces/product-interfaces'
import { useState } from 'react'
import { toast } from 'react-toastify'
import { useCartStore } from '@/src/store/cartStore'

interface Props {
  product: Product;
  inStock: number;
}

export default function AddToCart({ product, inStock }: Props) {
  
  const addProduct = useCartStore((state)=> state.addProduct);
  const [size, setSize] = useState<ValidSizes | undefined>();
  const [quantity, setQuantity] = useState<number>(1);
  
  
  const addToCart = () => {
    if (!size) {
      toast.warning('Selecciona una talla')
      return
    }
    if(!product.images) return
    const cartProduct = {
      id: product.id,
      slug: product.slug,
      title: product.title,
      price: product.price,
      qunatity: quantity,
      size: size,
      image: product.images[0] 
    }
    
    addProduct(cartProduct);
    setSize(undefined);
    setQuantity(1);
    toast.success('Producto agregado')
  }

  return (
    <>
      <SelectedSizes selectedSize={size} sizesAvailable={product.sizes} setSize={setSize} />
      <QuantitySelector maxQuantity={product?.inStock} onQuantityChanged={setQuantity} qunatity={quantity} />
      {
        inStock 
        ? <button
            className="flex w-fit items-center gap-x-2 p-2 rounded-lg bg-green-500 text-white hover:bg-green-400 cursor-pointer"
            onClick={addToCart}
          >
            Agregar al Carrito
            <ShoppingCartIcon />
          </button>
        : <span
            className="flex w-fit items-center gap-x-2 p-2 rounded-lg bg-red-500 text-white"
          >
            No disponible por el momento
          </span>
      }
    </>
  )
}
