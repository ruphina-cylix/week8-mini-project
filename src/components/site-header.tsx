import { Link, NavLink } from 'react-router-dom'
import { ShoppingBag } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { useCartStore } from '@/store/cart-store'
import { shop } from '@/data/shop'

export function SiteHeader() {
  const itemCount = useCartStore((state) =>
    state.items.reduce((count, item) => count + item.quantity, 0),
  )

  return (
    <header className="sticky top-0 z-20 border-b bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link to="/" className="text-xl font-bold tracking-tight" aria-label={`${shop.name} home`}>
          {shop.name}<span className="text-primary">.</span>
        </Link>
        <nav aria-label="Main navigation" className="flex items-center gap-3 sm:gap-6">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `text-sm font-medium transition-colors hover:text-primary ${isActive ? 'text-primary' : 'text-muted-foreground'}`
            }
          >
            Shop
          </NavLink>
          <NavLink
            to="/cart"
            className={({ isActive }) =>
              `flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary ${isActive ? 'text-primary' : 'text-muted-foreground'}`
            }
          >
            <ShoppingBag className="size-4" aria-hidden="true" />
            Cart
            {itemCount > 0 && <Badge variant="secondary">{itemCount}</Badge>}
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
