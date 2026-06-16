import { createContext, useContext, useState } from 'react'

type SidebarCtx = { collapsed: boolean; toggle: () => void }

export const SidebarContext = createContext<SidebarCtx>({ collapsed: false, toggle: () => {} })

export function useSidebarState(): SidebarCtx {
  const [collapsed, setCollapsed] = useState(false)
  return { collapsed, toggle: () => setCollapsed((p) => !p) }
}

export const useSidebar = () => useContext(SidebarContext)
