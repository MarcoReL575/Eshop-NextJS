"use client";

import type { CategoriesProducts } from "@/src/interfaces/categoriesInterface";
import type { Product, ValidSizes } from "@/src/interfaces/product-interfaces";
import { Button } from "../../ui/button";
import { useForm, type Resolver } from "react-hook-form";
import { FormInputsSchema, type FormInput } from "@/src/interfaces/formShecmaProduct";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import clsx from "clsx";
import { createUpdateProduct } from "./createUpdateProduct";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { ProductImage } from "../../product/image/ProductImage";
import { deleteProductImage } from "@/src/actions/product/deleteProductImge";

interface Props {
    product: Product | Partial<Product> | undefined;
    categories: CategoriesProducts[];
}

const sizes = ["XS", "S", "M", "L", "XL", "XXL"] as Product['sizes'];

export const ProductForm = ({ product, categories }: Props) => {

    const router = useRouter();

    const { register, handleSubmit, getValues, setValue, watch, formState: { errors } } = useForm<FormInput>({
        resolver: zodResolver(FormInputsSchema) as Resolver<FormInput>,
        defaultValues: {
            ...product,
            sizes: (product?.sizes ?? []) as ValidSizes[], 
            tags: Array.isArray(product?.tags) ? product?.tags.join(',') : (product?.tags ?? ''),
            price: product?.price ?? 0,
            inStock: product?.inStock ?? 0,
            description: product?.description ?? '',
            categoryId: product?.id ?? '',
            gender: product?.gender ?? undefined,
        }
    })

    const onSubmitForm = async(formData: FormInput) => {
        console.log('creando o editando')
        const { images, ...productToSave } = formData
        const newFormData = new FormData();

        if(product?.id){
            newFormData.append('id', product?.id ?? '');
        }
        newFormData.append('title', productToSave.title);
        newFormData.append('slug', productToSave.slug);
        newFormData.append('description', productToSave.description);
        newFormData.append('price', productToSave.price.toString());
        newFormData.append('inStock', productToSave.inStock.toString());
        newFormData.append('sizes', productToSave.sizes.toString());
        newFormData.append('tags', productToSave.tags);
        newFormData.append('categoryId', productToSave.categoryId);
        newFormData.append('gender', productToSave.gender);

        console.log(newFormData)
        if(images instanceof FileList) {
            for(let i = 0; i < images.length; i++){
                newFormData.append('images', images[i]);
            }
        }

        const productUpdate = await createUpdateProduct(newFormData)
        console.log(productUpdate)
        if(!productUpdate?.success){
            toast.warning('El producto no se pudo actualizar');
            return;
        }

        router.replace(`/admin/product/${productUpdate.product?.slug}`);

    }

    const selectedSizes = watch('sizes');

    const onSizeChange = (size: ValidSizes) => {
        const currentSizes = getValues('sizes')
        const newSizes = currentSizes.includes(size)
            ? currentSizes.filter((currentSize) => currentSize !== size)
            : [...currentSizes, size]
        setValue('sizes', newSizes, { shouldValidate: true })
    }

    return (
        <form
            className="grid px-5 mb-16 grid-cols-1 sm:px-0 sm:grid-cols-2 gap-10"
            onSubmit={handleSubmit(onSubmitForm, (validationErrors)=> {
                console.log("Error de Zod:", validationErrors)
            })}
        >
            {/* Textos */}
            <div className="w-full">
                <div className="flex flex-col mb-2">
                    <span>Título</span>
                    <input id='title' {...register('title', { required: true })} type="text" className="p-2 border rounded-md bg-gray-200" />
                    {errors?.title?.message && <p>{errors.title.message}</p>}
                </div>

                <div className="flex flex-col mb-2">
                    <span>Slug</span>
                    <input id='slug' {...register('slug', { required: true })} type="text" className="p-2 border rounded-md bg-gray-200" />
                    {errors?.slug?.message && <p>{errors.slug.message}</p>}
                </div>

                <div className="flex flex-col mb-2">
                    <span>Descripción</span>
                    <textarea
                        id='description' {...register('description', { required: true })}
                        rows={5}
                        className="p-2 border rounded-md bg-gray-200"
                    ></textarea>
                    {errors?.description?.message && <p>{errors.description.message}</p>}
                </div>

                <div className="flex flex-col mb-2">
                    <span>Price</span>
                    <input id='price' {...register('price', { required: true })} type="number" className="p-2 border rounded-md bg-gray-200" />
                    {errors?.price?.message && <p>{errors.price.message}</p>}
                </div>

                <div className="flex flex-col mb-2">
                    <span>Tags</span>
                    <input id='tags' {...register('tags', { required: true })} type="text" className="p-2 border rounded-md bg-gray-200" />
                    {errors?.tags?.message && <p>{errors.tags.message}</p>}
                </div>

                <div className="flex flex-col mb-2">
                    <span>Gender</span>
                    <select id='gender' {...register('gender', { required: true })} className="p-2 border rounded-md bg-gray-200">
                        <option value="">[Seleccione]</option>
                        <option value="men">Men</option>
                        <option value="women">Women</option>
                        <option value="kid">Kid</option>
                        <option value="unisex">Unisex</option>
                    </select>
                    {errors?.gender?.message && <p>{errors.gender.message}</p>}
                </div>

                <div className="flex flex-col mb-2">
                    <span>Categoria</span>
                    <select id='categoryId' {...register('categoryId', { required: true })} className="p-2 border rounded-md bg-gray-200">
                        <option value="">[Seleccione]</option>
                        {
                            categories.map((categorie) => (
                                <option key={categorie.id} value={categorie.id}>{categorie.name}</option>
                            ))
                        }
                    </select>
                    {errors?.categoryId?.message && <p>{errors.categoryId.message}</p>}
                </div>

                <Button className="w-full mt-10" type="submit">
                    Guardar
                </Button>
            </div>

            {/* Selector de tallas y fotos */}
            <div className="w-full">
                <div className="flex flex-col mb-2">
                    <span>Inventario</span>
                    <input id='inStock' {...register('inStock', { required: true })} type="number" className="p-2 border rounded-md bg-gray-200" />
                    {errors?.inStock?.message && <p>{errors.inStock.message}</p>}
                </div>
                {/* As checkboxes */}
                <div className="flex flex-col space-y-8">

                    <span>Tallas</span>
                    <div className="flex flex-row space-x-2">
                        {
                            sizes.map(size => (
                                <div
                                    key={size}
                                    onClick={() => onSizeChange(size)}
                                    className={clsx(
                                        "border border-black w-8 h-8 flex flex-none items-center justify-center cursor-pointer transition-all rounded-md",
                                        {
                                            'text-black font-bold': selectedSizes.includes(size),
                                            'text-gray-400': !selectedSizes.includes(size)
                                        }
                                    )}
                                >
                                    {size}
                                </div>
                            ))
                        }
                    </div>


                    <div className="flex flex-col mb-2">
                        <span>Fotos</span>
                        <input
                            id='images' {...register('images')}
                            type="file"
                            multiple
                            className="p-2 border rounded-md bg-gray-200"
                            accept="image/png, image/jpeg"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-10">
                        {
                            product?.productImages?.map((image) => (
                                <div key={image.id} className="flex flex-col items-center justify-center rounded-lg border border-gray-400 overflow-hidden">
                                    <ProductImage
                                        alt={product.title ?? ''}
                                        src={image.url}
                                        width={150}
                                        height={150}
                                        className="rounded-tl shadow-md w-full"
                                    />
                                    <button
                                        type="button"
                                        className="w-full py-2 text-white bg-red-500 rounded-br cursor-pointer hover:bg-red-400 font-semibold"
                                        onClick={() => deleteProductImage(image.id, image.url)}
                                    >
                                        Eliminar
                                    </button>
                                </div>
                            ))
                        }
                    </div>

                </div>
            </div>
        </form>
    );
};