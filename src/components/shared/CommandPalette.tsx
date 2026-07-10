import { useState } from 'react'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { motion } from 'framer-motion'
import { Search, FileText, Package, BarChart3, Settings, ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useCommandPalette } from '@/hooks/useCommandPalette'

const commands = [
  { id: 'dashboard', name: 'Go to Dashboard', icon: BarChart3, shortcut: 'G D', action: '/' },
  { id: 'inventory', name: 'View Inventory', icon: Package, shortcut: 'G I', action: '/inventory' },
  { id: 'analytics', name: 'Analytics', icon: FileText, shortcut: 'G A', action: '/analytics' },
  { id: 'settings', name: 'Settings', icon: Settings, shortcut: 'G S', action: '/settings' },
]

export function CommandPalette() {
  const { isOpen, setIsOpen } = useCommandPalette()
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  const filteredCommands = commands.filter((cmd) =>
    cmd.name.toLowerCase().includes(search.toLowerCase())
  )

  const handleCommand = (action: string) => {
    navigate(action)
    setIsOpen(false)
    setSearch('')
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="p-0 max-w-2xl">
        <div className="flex flex-col">
          <div className="flex items-center border-b border-border px-4">
            <Search className="mr-3 h-5 w-5 text-muted-foreground" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Type a command or search..."
              className="flex h-14 w-full border-none bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground"
              autoFocus
            />
          </div>
          <div className="max-h-[400px] overflow-y-auto p-2">
            <div className="px-2 py-1.5 text-xs font-medium text-muted-foreground">
              Suggestions
            </div>
            {filteredCommands.map((command, index) => {
              const Icon = command.icon
              return (
                <motion.button
                  key={command.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => handleCommand(command.action)}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm hover:bg-accent transition-colors"
                >
                  <Icon className="h-5 w-5 text-muted-foreground" />
                  <span className="flex-1 text-left">{command.name}</span>
                  <span className="text-xs text-muted-foreground">{command.shortcut}</span>
                  <ArrowRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100" />
                </motion.button>
              )
            })}
            {filteredCommands.length === 0 && (
              <div className="px-3 py-8 text-center text-sm text-muted-foreground">
                No results found
              </div>
            )}
          </div>
          <div className="flex items-center justify-between border-t border-border px-4 py-2">
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <kbd className="rounded border border-border bg-background px-1.5 py-0.5">↑↓</kbd>
                Navigate
              </span>
              <span className="flex items-center gap-1">
                <kbd className="rounded border border-border bg-background px-1.5 py-0.5">↵</kbd>
                Select
              </span>
              <span className="flex items-center gap-1">
                <kbd className="rounded border border-border bg-background px-1.5 py-0.5">esc</kbd>
                Close
              </span>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
