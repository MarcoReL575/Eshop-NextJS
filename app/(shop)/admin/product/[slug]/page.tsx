import { getCategories } from "@/src/actions/admin/getCategories"
import { getProductBySlug } from "@/src/actions/product/get-product-by-slug"
import { ProductForm } from "@/src/components/admin/product/FormProduct"
import Title from "@/src/components/title/Title"
import { redirect } from "next/navigation"

interface Props {
    params: Promise<{ slug: string }>
}

export default async function ProductPage({ params }: Props) {

  const { slug } = await params
  const product = await getProductBySlug(slug)
  const categories = await getCategories()
    
  return (
    <>
        <Title title='Edicón de Productos' subtitle={product?.title} />  
        <ProductForm product={product ?? {}} categories={categories} />
    </>
  )
}
