import { create } from 'zustand'

interface UIState {
  isSidebarOpen: boolean
  isDarkMode: boolean
  toggleSidebar: () => void
  toggleTheme: () => void
  setSidebarOpen: (open: boolean) => void
}

export const useUIStore = create<UIState>((set) => ({
  isSidebarOpen: true,
  isDarkMode: true,
  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
  toggleTheme: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
  setSidebarOpen: (open) => set({ isSidebarOpen: open }),
}))
