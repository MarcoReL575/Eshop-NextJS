'use server'

import type { AddressUser } from "@/src/interfaces/address";
import type { ValidSizes } from "@/src/interfaces/product-interfaces";
import type { Product } from "@prisma/client"
import { getUser } from "../auth/getUser";
import prisma from "@/src/lib/prisma";

interface ProductToOrder {
    productId: Product['id'];
    quantity: number;
    size: ValidSizes;
}

export const placeOrder = async (productId: ProductToOrder[], address: AddressUser) => {

    const session = await getUser()
    const userId = session?.user.id
    if (!userId) return { success: false, message: 'No hay sesión de usuario' }

    console.log({ productId, address, userId })

    const products = await prisma.product.findMany({
        where: {
            id: {
                in: productId.map((product) => product.productId)
            }
        }
    });

    const itesmInOrder = productId.reduce((count, p) => count + p.quantity, 0)

    const { subtotal, tax, total } = productId.reduce((totals, item) => {

        const productQuantity = item.quantity;
        const product = products.find((product) => product.id === item.productId);

        if (!product) throw new Error(`${item.productId} no existe`)

        const subtotal = product.price * productQuantity
        totals.subtotal += subtotal;
        totals.tax += subtotal * 0.16;
        totals.total += subtotal * 1.16;

        return totals
    }, { subtotal: 0, tax: 0, total: 0 })


    //Crear la transacción de la base de datos

    try {
        const prismaTx = await prisma.$transaction(async (tx) => {
            //Actualizar el stock de los productos
            const updatedProductsPromises = products.map(async (product) => {
                const productQuantity = productId.filter((p) =>
                    p.productId === product.id).reduce((acc, item) => item.quantity + acc, 0);

                if (productQuantity === 0) throw new Error(`${product.id} no tiene cantidad definida`);

                return await tx.product.update({
                    where: { id: product.id },
                    data: { inStock: { decrement: productQuantity } }
                });

            });

            const updatedProducts = await Promise.all(updatedProductsPromises)
            updatedProducts.forEach((products) => {
                if (products.inStock < 0) {
                    throw new Error(`${products.title} no tiene inventario suficiente`)
                }
            })

            //Crear la orden - Encabezado - Detalles
            const order = await tx.order.create({
                data: {
                    userId: userId,
                    items: itesmInOrder,
                    subTotal: subtotal,
                    tax: tax,
                    total: total,
                    paidAt: new Date(),
                    orderItems: {
                        createMany: {
                            data: productId.map((product) => ({
                                quantity: product.quantity,
                                size: product.size,
                                productId: product.productId,
                                price: products.find((productDb) => productDb.id === product.productId)?.price ?? 0
                            }))
                        }
                    },

                }
            })

            const orderAddress = await tx.orderAddress.create({
                data: {
                    firstName: address.firstName,
                    lastName: address.lastName,
                    address: address.address,
                    address2: address.address2,
                    postalCode: address.postalCode,
                    phone: address.phone,
                    city: address.city,
                    orderId: order.id,
                    countryId: address.country,
                }
            })

            //Crear la dirección de la orden
            return {
                order: order,
                orderAddress: orderAddress,
                updatedProducts: updatedProducts,

            }
        });

        return {
            success: true,
            order: prismaTx.order,
            prismaTx: prismaTx
        }
    } catch (error: any) {
        return {
            success: false,
            message: error?.message
        }
    }


}