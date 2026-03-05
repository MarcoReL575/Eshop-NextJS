'use server'

import type { CategoriesProducts } from "@/src/interfaces/categoriesInterface";
import prisma from "@/src/lib/prisma"

export const getCategories= async()=> {
    const categories = await prisma.category.findMany();
    return categories as CategoriesProducts[]
}