'use server'

import prisma from "@/src/lib/prisma"
import { getUser } from "../auth/getUser"

export const getOrderByUser = async()=> {
    const session = await getUser()
    if(!session?.user) return{
        success: false,
        message: 'Debes iniciar una sesión válida '
    }

    const orders = await prisma.order.findMany({
        where: {
            userId: session?.user.id
        },
        include: {
            orderAddresses: {
                select: {
                    firstName: true,
                    lastName: true
                }
            }
        }
    });

    return {
        success: true,
        orders: orders
    }
}