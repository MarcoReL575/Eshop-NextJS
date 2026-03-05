'use client'

import type { AddressUser } from '@/src/interfaces/address'
import { useCartStore } from '@/src/store/cartStore'
import { formatCurrency } from '@/src/utils/currencyFormat'
import { CheckCircleIcon } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Button } from '../ui/button'
import { placeOrder } from '@/src/actions/order/placeOrder'
import { useRouter } from 'next/navigation'

interface Props{
  addressUser: AddressUser | undefined | null
}

export default function DeliveryAddress({addressUser}: Props) {
  
  const router = useRouter()
  const resetCart = useCartStore((state)=> state.resetCart)
  const info = useCartStore((state)=> state.getSummaryInformation)
  const cartProducts = useCartStore((state) => state.cart)
  const [isPlacingOrder, setIsPlacingOrder] = useState(false)
  const [loaded, setLoaded]= useState(false)
  const [errorMEssage, setErrorMessage] = useState('')
  const productsToOrder = cartProducts.map((product)=> ({
    productId: product.id,
    quantity: product.qunatity,
    size: product.size
  }))
  const { impuesto, itemsInCart, subtotal, total } = info()

  useEffect(()=> {
    setLoaded(true)
  }, []);

  if (!loaded) return <p>Loading...</p>


  const handleCreateOrder = async()=> {
    setIsPlacingOrder(true)
    if(!addressUser) return
    console.log(productsToOrder)
    const response = await placeOrder( productsToOrder, addressUser)
    
    if(!response.success) {
      setIsPlacingOrder(false);
      setErrorMessage(response.message)
      return;
    };

    resetCart();
    router.replace('/orders/' + response.order?.id)
  }

  return (
    <section className='px-10 pt-4'>
      <div className='flex flex-col gap-1 pb-4'>
        <h2 className='text-xl font-semibold'>Dirección de entrega:</h2>
        <p>Nombre: {addressUser?.firstName} {addressUser?.lastName}</p>
        <p>Col. :{addressUser?.address}</p>
        <p>Ciudad: {addressUser?.city}</p>
        <p>País: {addressUser?.country}</p>
        <p>CP: {addressUser?.postalCode}</p>
        <p>Teléfono: {addressUser?.phone}</p>
      </div>
      <hr className='text-gray-400 rounded' />
      <div>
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
        <Button 
          className="my-4 flex mt-10 items-center justify-center p-2 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-400 cursor-pointer gap-x-2 mx-auto"
          onClick={handleCreateOrder}
        >
          <CheckCircleIcon />
          Realizar Compra 
        </Button>
      </div>
    </section>
  )
}
