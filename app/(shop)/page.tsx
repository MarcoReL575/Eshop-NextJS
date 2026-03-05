export const revalidate = 60;

import { getPaginatedProductsWithImages } from "@/src/actions/product-pagination";
import ProductGrid from "@/src/components/products/product-grid/ProductGrid";
import Title from "@/src/components/title/Title";
import { PaginationComponent } from "@/src/components/UIApp/pagination/Pagination";
import { redirect } from "next/navigation";


interface Props {
  searchParams: Promise<{ page: string }>
}

export default async function PageShop({ searchParams }: Props) {

  const page = (await searchParams).page ? parseInt((await searchParams).page) : 1
  const { products, currentPage, totalPages } = await getPaginatedProductsWithImages({page});

  if(products.length === 0) {
    redirect('/')
  }

  return (
    <div>
      <main>
        <Title 
          title="eShop" 
          subtitle="Todos los productos"
        />

        <ProductGrid products={products} />
        <section className="flex py-10">
          <PaginationComponent totalPages={totalPages} />
        </section>
      </main>
    </div>
  );
}
