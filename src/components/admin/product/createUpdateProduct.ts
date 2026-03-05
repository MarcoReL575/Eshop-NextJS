'use server'

import { FormInputsSchema } from '@/src/interfaces/formShecmaProduct'
import type { Product, ValidSizes } from '@/src/interfaces/product-interfaces';
import prisma from '@/src/lib/prisma';
import { revalidatePath } from 'next/cache';
import { v2 as cloudinary } from 'cloudinary';
import { toast } from 'react-toastify';
cloudinary.config( process.env.CLOUDINARY_URL ?? '' );

export const createUpdateProduct = async(formData: FormData)=> {
    const data = Object.fromEntries(formData);
    console.log(data)
    const productData = {
        ...data,
        sizes: typeof data.sizes === 'string' ? data.sizes.split(',') : [],
        images: typeof data.images === 'string' ? [data.images] : []
    }

    const productParced = FormInputsSchema.safeParse(productData)
    console.log(productParced)
    if(!productParced.success) return 

    const product = productParced.data;
    product.slug = product.slug.toLowerCase().replace(/ /g, '-').trim();
    

    const { id,  productImages, images, ...restProduct } = product

    try {
        const primsaTx = await prisma.$transaction(async(tx)=> {
            let productUpdtate: Product;
            const tagsArray = restProduct.tags.split(',').map((tag)=> tag.trim().toLowerCase())
    
            if(id){
                console.log(id)
                console.log(restProduct)
                productUpdtate = await prisma.product.update({
                    where: { id },
                    data: { 
                        ...restProduct,
                        tags: {
                            set: tagsArray
                        }
                    }
                })
            } else {
                console.log('creando')
                productUpdtate = await prisma.product.create({
                    data: { 
                        ...restProduct,
                        sizes: {
                            set: restProduct.sizes as ValidSizes[]
                        },
                        tags: {
                            set: tagsArray
                        }
                    }
                })
            }
            
            if (!product.id) throw new Error("ID del producto no encontrado");
            if(formData.getAll('images')){
                const images = await uploadImages(formData.getAll('images') as File[]);
                if(!images) {
                    toast.error('No se cargaron imágenes al Producto')
                    return
                }

                await prisma.productImage.createMany({
                    data: images.map((image)=> ({
                        url: image!,
                        productId: product.id!
                    }))
                });
            }
            return {productUpdtate};
        });

        revalidatePath('/admin/products');
        revalidatePath(`/admin/product/${product.slug}`);
        revalidatePath(`/products/${product.slug}`);

        return {
            success: true,
            product: primsaTx!.productUpdtate
        }
    } catch (error) {
        return{
            success: false,
            message: 'No se pudo realizar la operación'
        }
    }
} 


const uploadImages = async(images: File[])=> {
    try {
        const upload = images.map( async(image)=>{
            const buffer = await image.arrayBuffer();
            const base64Image = Buffer.from(buffer).toString('base64');
            const dataUrl = `data:${image.type};base64,${base64Image}`
            
            const response = await cloudinary.uploader.upload(dataUrl, {
                folder: 'dbobqyhkp'
            });
            
            return response.secure_url
        });

        const uploadImages = await Promise.all(upload)
        return uploadImages

        //Subimos a Cloudinary
    } catch (error) {
        console.log(error)
        return null
    }
}