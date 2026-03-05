import * as z from 'zod';

export const FormInputsSchema = z.object({
    id: z.string().uuid().optional().or(z.literal('')),
    title: z.string().min(3),
    slug: z.string().min(3).max(255),
    description: z.string().min(3).max(255),
    // Forzamos la salida como número explícitamente
    price: z.coerce.number().min(0),
    inStock: z.coerce.number().min(0),
    categoryId: z.string().min(1),
    sizes: z.array(z.enum(['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL'])).min(1, 'Selecciona al menos una talla'),
    tags: z.string().min(1, 'Los tags son obligatorios'),
    gender: z.enum(['men', 'women', 'kid', 'unisex']),
    type: z.enum(['shirts', 'pants', 'hoodies', 'hats']).optional(),
    images: z.any().optional(),
    productImages:  z.array(z.object({
        id: z.number(),
        url: z.string(),    
    })).optional()
})

export type FormInput = z.infer<typeof FormInputsSchema>