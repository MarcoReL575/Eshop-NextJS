'use client'

import { Button } from '../ui/button';
import { useForm } from 'react-hook-form';
import { addressSchema, type addressProps, type AddressUser } from '@/src/interfaces/address';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAddressStore } from '@/src/store/addressStore';
import { useEffect } from 'react';
import { setUserAddress } from '@/src/actions/address/setUserAddress';
import { deleteUserAddress } from '@/src/actions/address/delete-user-address';
import type { CountryInterface } from '@/src/interfaces/country.interface';
import type { ProfileUser } from '@/src/interfaces/product-interfaces';
import { getUserAddress } from '@/src/actions/address/getUserAddress';
import { useRouter } from 'next/navigation';

interface Props {
    countries: CountryInterface[];
    profileUser?: ProfileUser; 
    addressSaved?: AddressUser | null;
}

export default function CheckoutForm({countries, profileUser, addressSaved}: Props) {
    if(!profileUser) return

    const addressInfo = useAddressStore((state)=> state.address );
    const setAdress = useAddressStore((state)=> state.setAdress );
    const router = useRouter()
    const { handleSubmit, register, formState: { errors }, reset } = useForm<addressProps>({
        resolver: zodResolver(addressSchema),
        defaultValues: {
            ...addressSaved,
            checkbox: false,
        }
    });

    
    const onSubmitAddress = async(data: addressProps)=> {
        setAdress(data);
        const { checkbox, ...restAddress } = data
        if(checkbox === true) {
            await setUserAddress(restAddress, profileUser.id)
        } else {
            await deleteUserAddress(profileUser.id)
        } 
        router.push('/checkout');
    }
    
    useEffect(()=> {
        console.log(addressInfo)
        if(addressInfo.firstName)
            reset(addressInfo)
    }, []);

    return (
        <form onSubmit={handleSubmit(onSubmitAddress) } className="grid grid-cols-1 gap-2 sm:gap-5 sm:grid-cols-2">
            <div className="flex flex-col">
                <label htmlFor='firstName'>Nombre</label>
                <input id='firstName' {...register('firstName')}
                    type="text"
                    className={`p-2 border rounded-md bg-gray-200 ${errors.firstName && 'border-2 border-red-500'}`}
                />
            </div>

            <div className="flex flex-col">
                <label htmlFor='lastName'>Apellidos</label>
                <input id='lastName' {...register('lastName')}
                    type="text"
                    className={`p-2 border rounded-md bg-gray-200 ${errors.lastName && 'border-2 border-red-500'}`}
                />
            </div>

            <div className="flex flex-col">
                <label htmlFor='address'>Dirección</label>
                <input id='address' {...register('address')}
                    type="text"
                    className={`p-2 border rounded-md bg-gray-200 ${errors.address && 'border-2 border-red-500'}`}
                />
            </div>

            <div className="flex flex-col">
                <label htmlFor='address2'>Dirección 2 (opcional)</label>
                <input id='address2' {...register('address2')}
                    type="text"
                    className={`p-2 border rounded-md bg-gray-200 `}
                />
            </div>


            <div className="flex flex-col">
                <label htmlFor='postalCode'>Código postal</label>
                <input id='postalCode' {...register('postalCode')}
                    type="text"
                    className={`p-2 border rounded-md bg-gray-200 ${errors.postalCode && 'border-2 border-red-500'}`}
                />
            </div>

            <div className="flex flex-col">
                <label htmlFor='city'>Ciudad</label>
                <input id='city' {...register('city')}
                    type="text"
                    className={`p-2 border rounded-md bg-gray-200 ${errors.city && 'border-2 border-red-500'}`}
                />
            </div>

            <div className="flex flex-col">
                <label htmlFor='country'>País</label>
                <select id='country' {...register('country')}
                    className={`p-2 border rounded-md bg-gray-200 ${errors.country && 'border-2 border-red-500'}`}
                >
                    <option value="">[ Seleccione ]</option>
                    {
                        countries && countries.map((country)=> (
                            <option key={country.id} value={country.id}>{country.name}</option>
                        ))
                    }
                </select>
            </div>

            <div className="flex flex-col">
                <label htmlFor='phone'>Teléfono</label>
                <input id='phone' {...register('phone')}
                    type="text"
                    className={`p-2 border rounded-md bg-gray-200 ${errors.phone && 'border-2 border-red-500'}`}
                />
            </div>

            <div className='flex items-center justify-center'>
                <input 
                    id="checkbox" {...register('checkbox')}
                    type='checkbox'
                    name="checkbox" 
                    className='border border-black mr-1 size-4 rounded' 
                />
                   
                <label htmlFor="checkbox">¿Deseas recordar la dirección?</label>
            </div>

            <div className="flex flex-col items-center justify-center w-full">
                <Button className='w-full' type='submit'>
                    Siguiente
                </Button>               
            </div>
        </form>
    );
}