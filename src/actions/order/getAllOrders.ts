import prisma from "@/src/lib/prisma"
import { getUser } from "../auth/getUser";

export const getAllOrders = async() => {

    const session = await getUser()
    if(session?.profileUser.role !== 'admin') {
        return {
            success: false,
            message: 'El usuario no es Administrador'
        }
    }

    try {
        const orders = await prisma.order.findMany({
            orderBy: {
                createdAt: 'desc'
            },
            include: {
                orderAddresses: true,
                orderItems: {
                    select: {
                        price: true,
                        quantity: true,
                        size: true,

                        product:  {
                            select: {
                                title: true,
                                slug: true,
                                productImages: {
                                    select: { url: true },
                                    take: 1
                                }
                            }
                        }
                    }
                }
            }
        });
        return {
            success: true,
            orders: orders
        }
    } catch (error) {
        return {
            success: false,
            message: 'La orden no existe'
        }
    }

}