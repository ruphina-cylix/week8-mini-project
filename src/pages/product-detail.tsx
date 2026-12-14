import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Check, ShoppingBag } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ProductCard } from '@/components/product-card'
import { products } from '@/data/shop'
import { formatPrice } from '@/lib/format'
import { useCartStore } from '@/store/cart-store'

export function ProductDetail() {
  const { id } = useParams<{ id: string }>()
  const product = products.find((item) => item.id === id)
  const addItem = useCartStore((state) => state.addItem)

  if (!product) {
    return (
      <section className="mx-auto max-w-6xl px-4 py-24 text-center sm:px-6">
        <h1 className="text-3xl font-bold">Product not found</h1>
        <p className="mt-3 text-muted-foreground">The product may have moved or the link may be incorrect.</p>
        <Link to="/" className="mt-6 inline-block text-sm font-semibold text-primary underline">Return to shop</Link>
      </section>
    )
  }

  const related = products.filter((item) => item.id !== product.id).slice(0, 3)

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" aria-hidden="true" /> Back to shop
      </Link>
      <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="overflow-hidden rounded-sm border bg-muted">
          <img src={product.image} alt={product.name} className="aspect-square h-full w-full object-cover saturate-50" />
        </div>
        <div className="flex flex-col justify-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">{product.category}</p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">{product.name}</h1>
          <div className="mt-5 flex items-center gap-3">
            <span className="text-3xl font-bold">{formatPrice(product.price)}</span>
            {product.badge && <Badge variant="secondary">{product.badge}</Badge>}
          </div>
          <p className="mt-6 text-base leading-8 text-muted-foreground">{product.description}</p>
          <p className="mt-3 text-sm font-medium">Bottle size: {product.sizeMl} ml</p>
          <div className="mt-7 flex items-center gap-2 text-sm text-muted-foreground">
            <Check className="size-4 text-primary" aria-hidden="true" /> In stock and ready to add to your cart
          </div>
          <Button size="lg" className="mt-8 w-full sm:w-fit sm:min-w-48" onClick={() => addItem(product)}>
            <ShoppingBag aria-hidden="true" /> Add to cart
          </Button>
          <p className="mt-3 text-xs text-muted-foreground">This is a frontend demo. No payment is collected.</p>
        </div>
      </div>
      <section className="mt-20 border-t pt-12">
        <h2 className="text-2xl font-bold tracking-tight">You might also like</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((item) => <ProductCard key={item.id} product={item} />)}
        </div>
      </section>
    </div>
  )
}
