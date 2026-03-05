'use server'

import prisma from "@/src/lib/prisma"

export const deleteUserAddress = async(userId: string)=> {
    try {
        const deleteAddress = await prisma.userAddress.delete({
            where: { userId }
        });
        return {
            succes: true
        }
        
    } catch (error) {
        return {
            success: false,
            message: 'No se pudo eliminar la dirección'
        }
        console.log(error)
    }
}