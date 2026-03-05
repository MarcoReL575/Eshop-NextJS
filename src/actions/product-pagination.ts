'use server'


import type { Product, ProductProps } from "../interfaces/product-interfaces";
import prisma from "../lib/prisma"

interface PaginationOptions {
    page?: number;
    take?: number;
    gender?: Product['gender'];
}

export const getPaginatedProductsWithImages = async({ page = 1, take = 12, gender}: PaginationOptions)=> {
    if(isNaN(Number(page))) page = 1;
    if(page < 1 ) page = 1;
    try {
        const products =  await prisma.product.findMany({
            take,
            skip: ( page - 1 ) * take,
            include: {
                productImages: {
                    take: 2,
                    select: {
                        url: true,
                        id: true
                    }
                },
            },
            where: {
                gender: gender
            }
        });
        
        //2. Obtener el total de páginas
        const totalPages = Math.ceil( await prisma.product.count({
            where: {
                gender: gender
            }
        }) / take);
        console.log(`Total de páginas: ${totalPages}`);

        return {
            currentPage: page,
            totalPages,
            products: products.map((product)=> ({
                ...product,
                images: product.productImages.map((image)=> image.url)
            })) as Product[]
        }
    } catch (error) {
        throw new Error('No se pudo cargar los productos')
    }
}