'use client'

import { useSidebarStore } from "@/src/store/useSidebarStore"
import { MenuIcon } from "lucide-react"

export default function MenuButton() {
    
    const openMenu = useSidebarStore((state)=> state.openMenu)
  
    return (
    <button 
        className=" p-2 rounded-md transition-all hover:bg-gray-100 hover:text-black cursor-pointer"
        onClick={openMenu}
    >
        <MenuIcon />
    </button>
  )
}
