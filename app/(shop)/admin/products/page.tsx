
import { getAllOrders } from '@/src/actions/order/getAllOrders';
import { getPaginatedProductsWithImages } from '@/src/actions/product-pagination';
import { ProductImage } from '@/src/components/product/image/ProductImage';
import Title from '@/src/components/title/Title';
import { PaginationComponent } from '@/src/components/UIApp/pagination/Pagination';
import { CreditCardIcon, PlusIcon } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { redirect } from 'next/navigation';

interface Props {
  searchParams: Promise<{ page: string }>
}

export default async function OrdersPage({ searchParams }: Props) {

    const page = (await searchParams).page ? parseInt((await searchParams).page) : 1
    const { products, currentPage, totalPages } = await getPaginatedProductsWithImages({page});

    return (
        <>
            <Title title="Bienvenido al Panel Administrativo" subtitle='Mantenimiento de Productos' />

            <div className='flex justify-end mb-5'>
                <Link 
                    href="/admin/product/new" 
                    className='flex items-center gap-x-2 px-4 py-2 bg-green-500 rounded text-white font-semibold hover:bg-green-400'
                >
                    <PlusIcon />
                    Nuevo producto
                </Link>
            </div>

            <div className="mb-10">
                <table className="min-w-full">
                    <thead className="bg-gray-200 border-b">
                        <tr>
                            <th scope="col" className="text-sm font-medium text-gray-900 px-6 py-4 text-left">
                                Imagen
                            </th>
                            <th scope="col" className="text-sm font-medium text-gray-900 px-6 py-4 text-left">
                                Nombre del Producto
                            </th>
                            <th scope="col" className="text-sm font-medium text-gray-900 px-6 py-4 text-left">
                                Precio
                            </th>
                            <th scope="col" className="text-sm font-medium text-gray-900 px-6 py-4 text-left">
                                Categoría
                            </th>
                            <th scope="col" className="text-sm font-medium text-gray-900 px-6 py-4 text-left">
                                Stock
                            </th>
                            <th scope="col" className="text-sm font-medium text-gray-900 px-6 py-4 text-left">
                                Tallas
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            products.map((product) => (
                                <tr
                                    key={product.id}
                                    className="bg-white border-b transition duration-300 ease-in-out hover:bg-gray-100"
                                >
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                        <Link href={`/product/${product.slug}`}>
                                        {
                                            product.productImages &&
                                            <ProductImage 
                                                src={ product.productImages[0]?.url } 
                                                alt={product.title} 
                                                height={80} 
                                                width={80} 
                                                className='w-20 h-20 object-cover rounded' 
                                            />
                                        }
                                        </Link>
                                    </td>
                                    <td className="text-sm text-gray-900 font-light px-6 py-4 whitespace-nowrap">
                                        <Link href={`/admin/product/${product.slug}`} className='hover:underline'>
                                            {product.title}
                                        </Link>
                                    </td>
                                    <td className="text-sm  text-gray-900 font-light px-6">
                                        <span className='mx-2 text-green-800'>${product.price}</span>
                                    </td>
                                    <td className="text-sm text-gray-900 font-light px-6">
                                        <span className='mx-2 text-green-800'>{product.gender}</span>
                                    </td>
                                    <td className="text-sm text-gray-900 font-light px-6 ">
                                        <span className='mx-2 text-green-800'>{product.inStock}</span>
                                    </td>
                                    <td className="text-sm text-gray-900 font-light px-6 ">
                                        <span className='mx-2 text-green-800'>{product.sizes.join(',')}</span>
                                    </td>
                                </tr>
                            ))
                        }
                    </tbody>
                </table>
                <section className='my-10'>
                    <PaginationComponent totalPages={totalPages} />
                </section>
            </div>
        </>
    );
}