import { create } from 'zustand'

const STORAGE_KEY = 'sidebar-collapsed'

function readInitial(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === '1'
  } catch {
    return false
  }
}

type SidebarState = { collapsed: boolean; toggle: () => void }

export const useSidebar = create<SidebarState>((set) => ({
  collapsed: readInitial(),
  toggle: () =>
    set((state) => {
      const collapsed = !state.collapsed
      try {
        localStorage.setItem(STORAGE_KEY, collapsed ? '1' : '0')
      } catch {
        return { collapsed }
      }
      return { collapsed }
    }),
}))
