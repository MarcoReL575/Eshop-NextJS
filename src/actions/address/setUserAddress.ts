'use server'

import type { AddressUser } from "@/src/interfaces/address"
import prisma from "@/src/lib/prisma"

export const setUserAddress = async(address: AddressUser, userId: string)=> {
    try {
        const newAddress = await createOrReplaceAddress(address, userId)
        return {
            success: true,
            address: newAddress
        }
        
    } catch (error) {
        console.log(error)
        return{
            success: false,
            message: 'No se pudo guardar la dirección, vuelva a intentarlo'
        }
    }
}

const createOrReplaceAddress = async(address: AddressUser, userId: string)=> {
    try {
        const storedAdrres = await prisma.userAddress.findUnique({
            where: { userId }
        });

        const addressToSave = {
            userId: userId,
            address: address.address,
            address2: address.address2 ?? '',
            countryId: address.country,
            firstName: address.firstName,
            lastName: address.lastName,
            phone: address.phone,
            postalCode: address.postalCode,
            city: address.city
        }

        
        if(!storedAdrres) {
            const newAddress = await prisma.userAddress.create({
                data: addressToSave
            });
            
            return newAddress;
        }

        const updatedAddres = await prisma.userAddress.update({
            where: { userId },
            data: addressToSave
        });
    } catch (error) {
        console.log(error)
        throw new Error('No se pudo grabar la dirección')
    }
}