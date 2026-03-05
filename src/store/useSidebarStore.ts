'use client'

import { create } from 'zustand'

interface SidebarStore {
  menu: boolean
  openMenu: ()=> void
  closeMenu: ()=> void
}

export const useSidebarStore = create<SidebarStore>()((set) => ({
    menu: false,
    openMenu: ()=> set({ menu: true }),
    closeMenu: ()=> set({ menu: false })
}))
