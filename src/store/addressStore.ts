import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'
import type { addressProps } from '../interfaces/address'

interface addressStoreProps {
    address: addressProps;
    setAdress: (address: addressProps)=> void
}

export const useAddressStore = create<addressStoreProps>()(
    persist(
        (set) => ({
            address: {
                firstName: '',
                lastName: '',
                address: '',
                postalCode: '',
                city: '',
                country: '',
                phone: '',
                checkbox: false,
                address2: undefined
            },

            setAdress: (address)=> set({ address })
        }),
    { name: 'addressStore' },
    ),
)
