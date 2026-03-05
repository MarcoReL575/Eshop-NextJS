import * as z from 'zod';

export const addressSchema = z.object({
    firstName: z.string().min(2, { message: 'El nombre es obligatorio' }),
    lastName: z.string().min(2, { message: 'El nombre es obligatorio' }),
    address: z.string().min(2, { message: 'El nombre es obligatorio' }),
    address2: z.string().optional(),
    postalCode: z.string().min(2, { message: 'El nombre es obligatorio' }),
    city: z.string().min(2, { message: 'El nombre es obligatorio' }),
    country: z.string().min(2, { message: 'El nombre es obligatorio' }),
    phone: z.string().min(2, { message: 'El nombre es obligatorio' }),
    checkbox: z.boolean()
});

export type addressProps = z.infer<typeof addressSchema>

export interface AddressUser {
    firstName: string;
    lastName: string;
    address:   string;
    address2?:  string;
    postalCode: string;
    city:  string;
    country:   string;
    phone: string;
}