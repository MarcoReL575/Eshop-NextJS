import prisma from '../lib/prisma.js'
import { countries } from './seed-countries.js';
import { initialData } from './seed.js';


async function main() {
    //1. Borramos registros previos
    await prisma.orderAddress.deleteMany();
    await prisma.orderItem.deleteMany();
    await prisma.order.deleteMany();

    await prisma.userAddress.deleteMany();
    await prisma.user.deleteMany();
    await prisma.country.deleteMany();
    
    await prisma.productImage.deleteMany();
    await prisma.product.deleteMany();
    await prisma.category.deleteMany();

    const { categories, products } = initialData;

    // Categories
    const categoriesData = categories.map((category: string)=> ({
        name: category
    }));

    await prisma.category.createMany({
        data: categoriesData
    });

    await prisma.country.createMany({
        data: countries
    })

    const categoriesDB =  await prisma.category.findMany();

    const categoriesMap = categoriesDB.reduce( (map, category) => {
        map[category.name.toLowerCase()] = category.id;
        return map;
    }, {} as Record<string, string>)

    //productos
    for (const product of products) {
        const { type, images, ...rest } = product;
        
        const dbProduct = await prisma.product.create({
            data: {
                ...rest,
                categoryId: categoriesMap[type]
            }
        });

        // IMAGES
        const imagesData = images.map((image) => ({
            url: image,
            productId: dbProduct.id
        }));

        await prisma.productImage.createMany({
            data: imagesData
        });
    }
    console.log('Seed ejecutado correctamente');
}

(()=> {
    main()
})()