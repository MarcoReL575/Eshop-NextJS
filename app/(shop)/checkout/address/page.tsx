import { getUserAddress } from "@/src/actions/address/getUserAddress";
import { getUser } from "@/src/actions/auth/getUser";
import { getCountries } from "@/src/actions/country/country";
import CheckoutForm from "@/src/components/checkout/CheckoutForm";
import Title from "@/src/components/title/Title";

export default async function AddressPage() {

  const countries = await getCountries();
  const dataInfo = await getUser();
  if(!dataInfo) return
  const addressInfo = await getUserAddress(dataInfo?.profileUser.id)

  return (
    <div className="flex flex-col sm:justify-center sm:items-center mb-72 px-10 sm:px-0">
      <div className="max-w-4xl flex flex-col justify-center text-left border border-black rounded-lg p-5">
        <Title title="Dirección" subtitle="Dirección de entrega" />
        <CheckoutForm countries={countries} profileUser={dataInfo?.profileUser} addressSaved={addressInfo}  />
      </div>
    </div>
  )
}
