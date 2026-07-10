import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import { Sidebar } from '@/components/layout/Sidebar'
import { Navbar } from '@/components/layout/Navbar'
import { CommandPalette } from '@/components/shared/CommandPalette'
import { useTheme } from '@/hooks/useTheme'
import { Skeleton } from '@/components/shared/Skeleton'
import { useUIStore } from '@/store/uiStore'

const Dashboard = lazy(() => import('@/pages/Dashboard').then(m => ({ default: m.Dashboard })))
const Inventory = lazy(() => import('@/pages/Inventory').then(m => ({ default: m.Inventory })))
const NotFound = lazy(() => import('@/pages/NotFound').then(m => ({ default: m.NotFound })))

function App() {
  useTheme()
  const { isSidebarOpen } = useUIStore()

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background mesh-gradient">
        <Sidebar />
        <main
          className="transition-all duration-300 ease-in-out"
          style={{
            marginLeft: isSidebarOpen ? '260px' : '80px',
            marginTop: '64px',
          }}
        >
          <Navbar />
          <div className="p-6">
            <Suspense
              fallback={
                <div className="space-y-6">
                  <Skeleton className="h-8 w-48" />
                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                    {[...Array(4)].map((_, i) => (
                      <Skeleton key={i} className="h-32" />
                    ))}
                  </div>
                  <Skeleton className="h-[300px]" />
                </div>
              }
            >
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/inventory" element={<Inventory />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </div>
        </main>
        <CommandPalette />
      </div>
    </BrowserRouter>
  )
}

export default App
