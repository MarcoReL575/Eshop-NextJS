import prisma from "@/src/lib/prisma"
import { getUser } from "../auth/getUser";

export const getOrderById = async(id: string) => {

    const session = await getUser()

    try {
        const order = await prisma.order.findUnique({
            where: { id: id },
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

        if(!order) throw `${id} no existe`

        if(session?.profileUser.role === 'user') {
            console.log({sesion: session.user.id, orderId: order.id})
            if(session.user.id !== order.userId) {
                throw  `${id} usuario no corresponde`
            }
        }

        return {
            success: true,
            order: order
        }

    } catch (error) {
        return {
            success: false,
            message: 'La orden no existe'
        }
    }

}