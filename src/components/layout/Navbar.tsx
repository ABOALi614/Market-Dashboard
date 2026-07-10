import { motion } from 'framer-motion'
import { Search, Bell, User } from 'lucide-react'
import { useUIStore } from '@/store/uiStore'
import { ThemeSwitcher } from './ThemeSwitcher'
import { Breadcrumbs } from './Breadcrumbs'

export function Navbar() {
  const { isSidebarOpen } = useUIStore()

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="fixed top-0 right-0 z-30 h-16 border-b border-border/50 bg-background/80 backdrop-blur-xl"
      style={{
        left: isSidebarOpen ? '260px' : '80px',
        transition: 'left 0.3s ease-in-out',
      }}
    >
      <div className="flex h-full items-center justify-between px-6">
        <Breadcrumbs />
        
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search... (⌘K)"
              className="h-9 w-64 rounded-lg border border-input bg-background pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 transition-all"
            />
          </div>
          
          <button className="relative rounded-lg p-2 hover:bg-accent transition-colors">
            <Bell className="h-5 w-5" />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-destructive" />
          </button>
          
          <button className="flex h-9 w-9 items-center justify-center rounded-full bg-primary">
            <User className="h-5 w-5 text-primary-foreground" />
          </button>
          
          <ThemeSwitcher />
        </div>
      </div>
    </motion.header>
  )
}
