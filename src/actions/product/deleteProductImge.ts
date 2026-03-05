'use server'

import { v2 as cloudinary } from 'cloudinary';
import prisma from "@/src/lib/prisma";
import { revalidatePath } from "next/cache";
cloudinary.config( process.env.CLOUDINARY_URL ?? '' );



export const deleteProductImage = async(imageId: number, imageUrl: string)=> {
    if(!imageUrl.startsWith('http')){
        return{
            success: false,
            message: 'No se pueden eliminar las imágenes del File System'
        }
    }

    const imageName = imageUrl.split('/').pop()?.split('.')[0] ?? '';
    const folderName = 'dbobqyhkp'; 
    const publicId = `${folderName}/${imageName}`;
    try {
        await cloudinary.uploader.destroy(publicId)
        const deletedImage = await prisma.productImage.delete({
            where: { id: imageId },
            select: {
                product: {
                    select: {
                        slug: true
                    }
                }
            }
        });;

        //Revalidamos los paths
        revalidatePath('/admin/products');
        revalidatePath(`/admin/product/${deletedImage.product.slug}`);
        revalidatePath(`/product/${deletedImage.product.slug}`);

    } catch (error) {
        return{
            success: false,
            message: 'No se pueden eliminar las imágenes del File System'
        }
    }
}