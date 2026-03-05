'use server'
import { type FormSchemaCreateAccount, type FormSchemaSignInFormSchema } from '@/src/interfaces/form-login-createaccount';
import { createClient } from '@/src/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { registerUser } from './register';
import { getUerSessionPrisma } from './getUserPrisma';
import { getUser } from './getUser';


export async function signIn(formData: FormSchemaSignInFormSchema) {
    const supabase = await createClient()
    const { error, data } = await supabase.auth.signInWithPassword(formData)
    
    if (error) return{ success: false, message:error.message }
    
    revalidatePath('/', 'layout')  
    return { success: true, message: 'Usuario autenticado correctamente', data}
}


export async function signUpNewUser (formData: FormSchemaCreateAccount) {
    const supabase = await createClient()
    const { error, data } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
            data: {
                name: formData.username
            }
        }
    });

    if (error) return{ success: false, message:error.message }

    const info = await getUser()
    if(!info) return
    const userPrisma = await registerUser(formData, info?.profileUser.id)
    return { success: true, message: 'Usuario autenticado correctamente', data }
}

export const getUserInfo = async(email?: string)=> {
    if(!email) return
    const getUser = await getUerSessionPrisma(email)
    return getUser
}