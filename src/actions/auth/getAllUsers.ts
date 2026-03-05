import prisma from "@/src/lib/prisma"
import { getUser } from "./getUser"
import type { User } from "@prisma/client"

export const getAllUsers = async()=> {
    const user = await getUser()
    if(user?.profileUser.role !== 'admin') return {
        success: false,
        message: 'El usuario no tiene permisos de Administrador'
    }

    const users = await prisma.user.findMany({orderBy: { name: 'asc' }});
    return{
        success: true,
        users: users
    }
}