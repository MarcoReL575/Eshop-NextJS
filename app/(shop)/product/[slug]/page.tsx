export const revalidate = 604800; //7 días

import { getProductBySlug } from "@/src/actions/product/get-product-by-slug";
import CarousselProducts from "@/src/components/caroussel/CarousselProducts";
import StockLabel from "@/src/components/product/stock-label/StockLabel";
import AddToCart from "@/src/components/UIApp/slug/AddToCart";

interface Props {
  params: Promise<{ slug: string }>
}

export default async function ProductPage({ params }: Props) {

  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if(!product) return 
  return (
    <section className="w-full flex flex-col md:grid grid-cols-3 my-10">
      <div className="col-span-2 ">
        <CarousselProducts images={product?.images} title={product.title} />
      </div>
      <div className="flex flex-col space-y-4 p-4 rounded-2xl">
        <StockLabel slug={product?.slug} />
        <h1 className="text-xl font-semibold">{product?.title}</h1>
        <span className="text-2xl font-bold">${product?.price}</span>
        <AddToCart product={product} inStock={product.inStock}  />
        <span className="text-lg font-semibold">Descripción del producto:</span>
        <p>{product?.description}</p>
      </div>
    </section>
  )
}
