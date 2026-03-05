
import { getOrderById } from "@/src/actions/order/getOrderById";
import PayPalButton from "@/src/components/paypal/PayPalButton";
import Providers from "@/src/components/providers/Providers";
import { formatCurrency } from "@/src/utils/currencyFormat";
import { CreditCardIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface Props {
  params: Promise<{ id: string }>
}

export default async function CartPage( { params }: Props) {
  const {id} = await params
  
  const { order } = await getOrderById(id)
  console.log(order)


  const address = order?.orderAddresses
  const orderItems = order!.orderItems
  const client = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID
  console.log(client)

  if(!order) return <div>No hay una orden Existente</div>

  return (
    <>
      <Providers>
        <section className="flex flex-col my-4">
          <div className={`py-2 px-5 text-white my-2 flex gap-x-2 rounded-lg w-1/2 ${order?.isPaid ? 'bg-green-500': 'bg-red-500'}`}>
            <CreditCardIcon />
            <span>{order?.isPaid? 'Pagado': 'Pendiente'}</span>
          </div>
          <span className="w-full text-2xl font-semibold mx-auto">{order?.isPaid && '¡Gracias por su compra. Vuelva Pronto!'}</span>
        </section>
        <section className='w-full gap-4 flex flex-col md:flex-row'>
          <div className="flex flex-col gap-y-4">
          {
            orderItems.map((product)=> (
              <article 
                key={product.product.slug}
                className="grid grid-cols-3 border items-center rounded-xl w-fi max-w-xl overflow-hidden h-fit"
              >
                <div className="flex items-start justify-start">
                  <Image
                    alt={product.product.title}
                    src={`/products/${product.product.productImages[0].url}`}
                    width={100}
                    height={100}
                    className="h-30 w-full object-contain"
                  />
                </div>
                <section className="flex flex-col justify-around h-full">
                  <Link href={`/product/${product.product.slug}`} className="hover:underline cursor-pointer">
                    <h1 className="text-sm">{product.product.title}</h1>
                  </Link>
                  <span className="text-sm font-semibold">Artículos: {product.quantity}</span>
                </section>
                <section className="flex flex-col items-center justify-around h-full">
                  <span className="text-xl font-semibold">${product.price}</span>
                </section>
            </article>
            ))  
          }
          </div>
          <div className="bg-white w-full max-w-lg h-fit mx-auto p-4 rounded-lg shadow-lg space-y-2">
            <section className='px-10 pt-4'>
              <div className='flex flex-col gap-1 pb-4'>
                <h2 className='text-xl font-semibold'>Dirección de entrega:</h2>
                <p>Nombre: {address?.firstName} {address?.lastName}</p>
                <p>Col. :{address?.address}</p>
                <p>Ciudad: {address?.city}</p>
                <p>País: {address?.countryId}</p>
                <p>CP: {address?.postalCode}</p>
                <p>Teléfono: {address?.phone}</p>
              </div>
              <hr className='text-gray-400 rounded' />
              <div>
                <h2 className='text-xl font-semibold my-4'>Resumen de Orden:</h2>
                <div className="w-full flex text-sm items-center justify-between">
                  <p>No. Productos</p> 
                  <p>{order?.items + ' '}{order!.items === 1? 'artículo': 'artículos'}</p>
                </div>
                <div className="w-full flex text-sm items-center justify-between">
                  <p>Subtotal</p> 
                  <p>{formatCurrency(order.subTotal)}</p>
                </div>
                <div className="w-full flex text-sm items-center justify-between">
                  <p>Impuestos</p> 
                  <p>{formatCurrency(order.tax)}</p>
                </div>
                <div className="w-full flex items-center justify-between text-xl font-semibold">
                  <p className="">Total</p> 
                  <p>{formatCurrency(order.total)}</p>
                </div>
                {
                  !order.isPaid && <PayPalButton orderId={order.id} amount={order.total} />
                }
              </div>
            </section>
          </div>
        </section>
      </Providers>
    </>
  )
}
