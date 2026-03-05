'use client'
import { SearchIcon, ShoppingCartIcon } from "lucide-react";
import MenuButton from "./MenuButton";
import Link from "next/link";
import { useCartStore } from "@/src/store/cartStore";
import { useEffect, useState } from "react";


export default function TopMenu() {
  const totalItems = useCartStore((state)=> state.getTotalITems())
  const [loaded, setLoaded] = useState(false);

  useEffect(()=> {
    setLoaded(true)
  }, []);

  return (
    <nav className="flex px-5 justify-between items-center w-full py-5">
        {/*Logo*/}
        <div>
            <Link href='/'>
                <span className='antialiased font-bold text-2xl'>EShop</span>
            </Link>
        </div>

        {/*Center Menu*/}
        <div className="hidden sm:block space-x-2">
          <Link href='/gender/men' className="p-2 rounded-md transition-all hover:bg-gray-100 hover:text-black">Hombres</Link>
          <Link href='/gender/women' className="p-2 rounded-md transition-all hover:bg-gray-100 hover:text-black">Mujeres</Link>
          <Link href='/gender/kid' className="p-2 rounded-md transition-all hover:bg-gray-100 hover:text-black">Niños</Link>
        </div>
        
        {/* Search, Cart, Menu */}
        <div className="flex items-center gap-x-4">
          <Link href='/search'>
            <SearchIcon size={25} />
          </Link>

          <Link href={(totalItems === 0) && loaded ? '/empty' : '/cart'}>   
            <div className="relative">
              {
                ( loaded && totalItems > 0) && (
                <span className="fade-in absolute -top-2 -right-2 text-xs font-bold rounded-full bg-red-500 text-white size-5 flex items-center justify-center">
                  {totalItems}
                </span>
                )
              }
              <ShoppingCartIcon size={25} />
            </div>
          </Link>

          <MenuButton />
        </div>
    </nav>
  )
}
