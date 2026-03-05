import prisma from "@/src/lib/prisma"

export const getUerSessionPrisma = async(email: string)=>{
    const user = await prisma.user.findFirst({
        where: { email }
    });
    return user
}