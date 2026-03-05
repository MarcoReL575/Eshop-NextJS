'use server'

import type { PayPalOrderResponse } from "@/src/interfaces/paypal"
import prisma from "@/src/lib/prisma"
import { revalidatePath } from "next/cache"
import { toast } from "react-toastify"
import { success } from "zod"

export const paypalCheckPayment = async (transactionId: string) => {
    const authToken = await getPayPalBearerToken()
    console.log(authToken)
    if (!authToken) return{
        succes: false,
        message: 'No se pudo obtener la verificación'
    }
    
    const response = await verifyPayPalPayment(transactionId, authToken);
    if (!response) return{
        succes: false,
        message: 'Error al verificar el pago'
    }

    const { status, purchase_units } = response
    const { invoice_id: orderId } = purchase_units[0]
    
    if(status !== 'COMPLETED' ) {
        return {
            succes: false,
            message: 'Aún no se ha confirmado el pago'
        }
    }

    try {
        await prisma.order.update({
            where: { id: orderId },
            data: {
                isPaid: true,
                paidAt: new Date()
            }
        })

        revalidatePath(`/orders/${orderId}`);

        return toast.success('Compra realizada con éxito')
    } catch (error) {
        return {
            succes: false,
            message: 'Pago no realizado'
        }
    }

    console.log({status,purchase: purchase_units})
}


const getPayPalBearerToken = async (): Promise<string | null> => {
    console.log('tokenn')
    const PAYPAL_CLIENT_ID = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID;
    const PAYPAL_SECRET = process.env.PAYPAL_SECRET;
    const oauth2Url = process.env.PAYPAL_OAUTH_URL ?? '';

    const base64Token = Buffer.from(`${PAYPAL_CLIENT_ID}:${PAYPAL_SECRET}`, "utf-8").toString('base64')
    
    const myHeaders = new Headers();
    myHeaders.append("Authorization", `Basic ${base64Token}`);

    const urlencoded = new URLSearchParams();
    urlencoded.append("grant_type", "client_credentials");

    const requestOptions = {
        method: "POST",
        headers: myHeaders,
        body: urlencoded,
    };

    try {
        const result = await fetch(oauth2Url, {...requestOptions, cache: 'no-store'}).then((response) => response.json());
        return result.access_token
    } catch (error) {
        console.log(error)
        return null
    }
};

const verifyPayPalPayment = async (paypalTransactionId: string, bearerToken: string): Promise<PayPalOrderResponse|null> => {
    const paypalOrderUrl= `${process.env.PAYPAL_ORDERS_URL}/${paypalTransactionId}`
    const myHeaders = new Headers();
    myHeaders.append("Authorization", `Bearer ${bearerToken}`);

    const requestOptions = {
        method: "GET",
        headers: myHeaders,
    };

    try {
        const response = await fetch(paypalOrderUrl, {...requestOptions, cache: 'no-store'}).then((response) => response.json())
        return response
            
    } catch (error) {
        console.log(error)
        return null
    }

}