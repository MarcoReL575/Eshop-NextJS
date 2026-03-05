'use client'

import { LogInIcon, LogOutIcon, SearchIcon, ShirtIcon, TicketCheckIcon, TicketIcon, UserIcon, UsersIcon, XIcon } from "lucide-react";
import ItemNavLink from "./ItemNavLink";
import { useSidebarStore } from "@/src/store/useSidebarStore";
import type { User } from "@supabase/supabase-js";
import { Button } from "../../ui/button";
import type { ProfileUser } from "@/src/interfaces/product-interfaces";

interface Props {
    profileUser?: ProfileUser;
    user?: User
}

export default function Sidebar({user, profileUser}: Props) {

    const closeMenu = useSidebarStore((state)=> state.closeMenu)
    const menu = useSidebarStore((state)=> state.menu)

  return (
    <section>
        { menu && ( 
            <>
                {/* Background black */}
                <div className="fixed top-0 left-0 w-screen h-screen z-10 bg-black/30"/> 
                
                {/* Background blur */}
                <div className="fixed top-0 left-0 w-screen h-screen z-10 backdrop-blur-xs"/> 
            </>
        )}

        { /* NavBar */ }
        <nav className={`fixed right-0 top-0 w-[400] h-screen bg-white z-20 shadow-2xl transform transition-all duration-300 ease-in p-2 
            ${!menu && 'translate-x-full'}`}
        > 
            <div className="flex flex-col justify-between h-full py-5">
                <section>
                    <button 
                        className=" absolute top-4 right-6 flex h-8 w-8 border border-black rounded-lg items-center justify-center cursor-pointer hover:bg-black/20"
                        onClick={closeMenu}
                    >
                        <XIcon size={25} />
                    </button>
                    <div className=" relative mt-14">
                        <SearchIcon size={25} className="absolute top-2 left-2" />
                        <input 
                            type="text"
                            placeholder="Buscar"
                            className="w-full bg-gray-50 px-10 py-1 rounded-lg border-b-2 text-xl border-gray-200 focus:outline-none focus:border-blue-500" 
                        />
                    </div>
                    <div className="flex flex-col gap-y-3 mt-4">
                        { user && <p className="text-lg">Bienvenido: <span className="font-semibold">{user.user_metadata.name}</span> </p> }
                        { user && <ItemNavLink href='/' icon={<UserIcon />} title="Perfil"/> }
                        { user &&  <ItemNavLink href='/orders' icon={<TicketIcon />} title="Mis Órdenes"/> }
                        { user 
                          ? <form action="/auth/signout" method="post">
                                <Button variant='destructive' type="submit">
                                    <LogOutIcon size={12} />
                                    Cerrar Sesión
                                </Button>
                            </form>
                          : <ItemNavLink href='/auth/login' icon={<LogInIcon />} title="Ingresar"/> 
                        }
                    </div>
                    <hr className="w-full h-px bg-gray-50 my-10"/>
                    {
                        profileUser?.role === 'admin' &&

                        <div className="flex flex-col gap-y-3 mt-4">
                            <ItemNavLink href='/admin/products' icon={<ShirtIcon />} title="Productos"/>
                            <ItemNavLink href='/admin/orders' icon={<TicketCheckIcon />} title="Órdenes"/>
                            <ItemNavLink href='/admin/users' icon={<UsersIcon />} title="Usuarios"/>
                        </div>
                    }
                </section>

                { user && (
                <section className="flex flex-col items-center justify-center gap-y-4">
                    
                   
                </section>
                )}
            </div>
        </nav>
    </section>
  )
}
