'use server'

import prisma from "@/src/lib/prisma"

export const getUserAddress = async(userId?: string)=> {
    if(!userId) return
    try {
        const getAddress = await prisma.userAddress.findFirst({ where: { userId } });
        if(!getAddress) return null
        
        const { countryId, address2, ...rest } = getAddress

        return {
            ...rest,
            address2: address2 ? address2 : '',
            country: countryId,
        }
    } catch (error) {
        console.log(error)
        return null
    }   
}