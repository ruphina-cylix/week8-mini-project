import { Link } from 'react-router-dom'
import { ArrowUpRight, Plus } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { formatPrice } from '@/lib/format'
import { useCartStore } from '@/store/cart-store'
import type { Product } from '@/types/product'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem)

  return (
    <Card className="gap-0 overflow-hidden p-0 transition-shadow hover:shadow-lg">
      <Link to={`/products/${product.id}`} className="group relative block aspect-[4/3] overflow-hidden" aria-label={`View ${product.name}`}>
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {product.badge && <Badge className="absolute left-4 top-4">{product.badge}</Badge>}
      </Link>
      <CardContent className="flex flex-1 flex-col p-4">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{product.category} · {product.sizeMl} ml</p>
        <Link to={`/products/${product.id}`} className="mt-2 flex items-start justify-between gap-2 text-lg font-semibold hover:text-primary">
          <span>{product.name}</span>
          <ArrowUpRight className="mt-1 size-4 shrink-0" aria-hidden="true" />
        </Link>
        <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{product.description}</p>
        <div className="mt-auto flex items-center justify-between gap-2 pt-5">
          <span className="text-lg font-bold">{formatPrice(product.price)}</span>
          <Button size="sm" onClick={() => addItem(product)} aria-label={`Add ${product.name} to cart`}>
            <Plus aria-hidden="true" /> Add
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
