'use server'

import { createClient } from "@/src/lib/supabase/server"
import { getUser } from "./getUser"
import prisma from "@/src/lib/prisma"
import { revalidatePath } from "next/cache"

export const changeRolUser = async(userId: string, role: string)=> {
    console.log(userId, role)
    const newRole = role === 'admin' ? 'admin':'user'
    console.log(newRole)
    const session = await getUser()
    const supabase = await createClient()
    if(session?.profileUser.role !== 'admin') {
        return{
            success: false,
            message: 'El usuario no tiene las credenciales de Administrador'
        }
    }

    try {
        const user = await supabase
            .from('profiles')
            .update({ role: role})
            .eq('id', userId)

        const userPrisma = await prisma.user.update({
            where: { id: userId},
            data: { role: newRole }
        });

        revalidatePath('/admin/users')
        return {
            success: true
        }
    } catch (error) {
        return{
            success: false,
            message: 'El usuario no tiene las credenciales de Administrador'
        }
    }
}