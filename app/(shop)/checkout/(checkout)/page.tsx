
import { getUserAddress } from "@/src/actions/address/getUserAddress"
import { getUser } from "@/src/actions/auth/getUser"
import DeliveryAddress from "@/src/components/cart/DeliveryAddress"
import OrderProducts from "@/src/components/cart/OrderProducts"
import Title from "@/src/components/title/Title"

export default async function CartPage() {
  
  const user = await getUser()
  const addressUser = await getUserAddress(user?.user.id)

  return (
    <>
      <div>
        <Title title="Verificar Orden" />
      </div>
      <div className="">
        <p>Editar Carrito</p>
      </div>
      <section className='w-full gap-4 flex flex-col md:flex-row'>
        <OrderProducts address={addressUser} />
        <div className="bg-white w-full max-w-lg h-fit mx-auto p-4 rounded-lg shadow-lg space-y-2">
          <DeliveryAddress addressUser={addressUser} />
        </div>
      </section>
    </>
  )
}
