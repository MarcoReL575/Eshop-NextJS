import * as z from 'zod';

export const CreateAccountFormSchema = z.object({
    username: z.string().min(3, { message: '*El usuario es obligatorio' }),
    email: z.email({ message: '*Email inválido. Por favot ingresa uno que sea válido' }),
    password: z.string().min(4, { message: '*La contraseña debe tener al menos 6 caracteres' }),
    confirmPassword: z.string().min(4, { message: '*La contraseña debe tener al menos 6 caracteres' }),
});
export type FormSchemaCreateAccount = z.infer<typeof CreateAccountFormSchema>


export const signInFormSchema = z.object({
    email: z.email({ message: '*Email inválido. Por favot ingresa uno que sea válido' }),
    password: z.string().min(4, { message: '*La contraseña debe tener al menos 6 caracteres' }),
});
export type FormSchemaSignInFormSchema = z.infer<typeof signInFormSchema>