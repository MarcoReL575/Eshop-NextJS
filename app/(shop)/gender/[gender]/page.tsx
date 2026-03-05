export const revalidate = 60;

import { getPaginatedProductsWithImages } from "@/src/actions/product-pagination";
import ProductGrid from "@/src/components/products/product-grid/ProductGrid";
import Title from "@/src/components/title/Title";
import { PaginationComponent } from "@/src/components/UIApp/pagination/Pagination";
import type { Product } from "@prisma/client";

import { redirect } from "next/navigation";

interface Props {
  params: Promise<{ gender: string }>
  searchParams : Promise <{ page: string }>
}

export default async function CategoryPage({ params, searchParams }: Props) {

  const { gender } = await params;
  const page = (await searchParams).page ? parseInt((await searchParams).page) : 1
  console.log(page)
  const { products, currentPage, totalPages } = await getPaginatedProductsWithImages({
    page,
    gender: gender as Product['gender']
  });

  if(products.length === 0) {
    redirect(`/gender/${gender}`)
  }


  const labels: Record<Product['gender'], string> = {
    'men': 'para Hombres',
    'women': 'para Mujeres',
    'kid': 'para Niños',
    'unisex': 'para Todos'
  }


  return (
    <>
      <Title 
        title={'Página de '} 
        subtitle={`Artículos  ${(labels as any)[gender]}`}
        className="mb-2"
      />

      <ProductGrid products={products} />

      <section className="my-10">
        <PaginationComponent totalPages={totalPages} />
      </section>
    </>
  )
}

