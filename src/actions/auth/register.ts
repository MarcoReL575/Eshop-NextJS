'use server'
import type { FormSchemaCreateAccount } from "@/src/interfaces/form-login-createaccount"
import prisma from "@/src/lib/prisma"


export const registerUser = async(profileUser: FormSchemaCreateAccount, userId: string)=> {
    if(!profileUser) return
    
    try {
        const user = await prisma.user.create({
            data: {
                id: userId,
                name:  profileUser.username,
                email: profileUser.email,
                role: 'user'
            },
            select: {
                id: true,
                name: true,
                email: true,
            }
        })
        return{
            succes: true,
            message: 'Usuario creado en DB'
        }
    } catch (error) {
        console.log(error)
        return{
            success: false,
            message: 'no se creo usuario'
        }
    }
}