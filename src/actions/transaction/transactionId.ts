'use server'

import prisma from "@/src/lib/prisma"

export const setTransactionId = async( orderId: string, transactionId: string )=> {
    try {
        const order = await prisma.order.update({
            data: { transactionId: transactionId },
            where: { id:  orderId}
        });

        if(!order) return {
            success: false,
            message: 'No se encontró la orden'
        }

        return {
            success: true,
            message: 'Operación exitosa'
        }
    } catch (error) {
        return {
            success: false,
            message: 'No se pudo generar la operación'
        }
    }
}