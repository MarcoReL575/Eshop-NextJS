'use server'

import type { CountryInterface } from "@/src/interfaces/country.interface";
import prisma from "@/src/lib/prisma"

export const getCountries = async()=> {
    try {
        const countries = await prisma.country.findMany({
            orderBy: {
                name: 'asc'
            }
        });
        
        return countries as CountryInterface[]
    } catch (error) {
        console.log(error)
        return {} as CountryInterface[]
    }
}