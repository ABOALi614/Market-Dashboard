import { useLocation, Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Breadcrumbs() {
  const location = useLocation()
  const pathnames = location.pathname.split('/').filter((x) => x)

  const breadcrumbs = [
    { name: 'Home', href: '/' },
    ...pathnames.map((name, index) => ({
      name: name.charAt(0).toUpperCase() + name.slice(1),
      href: '/' + pathnames.slice(0, index + 1).join('/'),
    })),
  ]

  return (
    <nav className="flex items-center space-x-2 text-sm">
      {breadcrumbs.map((breadcrumb, index) => (
        <div key={breadcrumb.href} className="flex items-center">
          {index > 0 && (
            <ChevronRight className="mx-2 h-4 w-4 text-muted-foreground" />
          )}
          <Link
            to={breadcrumb.href}
            className={cn(
              'transition-colors hover:text-foreground',
              index === breadcrumbs.length - 1
                ? 'font-medium text-foreground'
                : 'text-muted-foreground'
            )}
          >
            {breadcrumb.name}
          </Link>
        </div>
      ))}
    </nav>
  )
}
