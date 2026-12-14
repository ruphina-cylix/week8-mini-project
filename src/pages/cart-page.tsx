import { Link } from 'react-router-dom'
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { formatPrice } from '@/lib/format'
import { useCartStore } from '@/store/cart-store'

export function CartPage() {
  const items = useCartStore((state) => state.items)
  const removeItem = useCartStore((state) => state.removeItem)
  const updateQuantity = useCartStore((state) => state.updateQuantity)
  const clearCart = useCartStore((state) => state.clearCart)
  const itemCount = items.reduce((count, item) => count + item.quantity, 0)
  const subtotal = items.reduce((total, item) => total + item.product.price * item.quantity, 0)

  return (
    <div className="mx-auto min-h-[70vh] max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
      <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" aria-hidden="true" /> Continue shopping
      </Link>
      <div className="mt-7 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Your selection</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight">Shopping cart</h1>
          <p className="mt-2 text-muted-foreground">{itemCount} {itemCount === 1 ? 'item' : 'items'} in your cart</p>
        </div>
        {items.length > 0 && <Button variant="ghost" size="sm" onClick={clearCart}>Clear cart</Button>}
      </div>

      {items.length === 0 ? (
        <Card className="mt-8 items-center py-14 text-center">
          <CardContent className="flex flex-col items-center">
            <div className="mb-5 flex size-16 items-center justify-center rounded-full bg-secondary"><ShoppingBag className="size-8 text-primary" aria-hidden="true" /></div>
            <h2 className="text-xl font-semibold">Your cart is empty</h2>
            <p className="mt-2 max-w-sm text-sm text-muted-foreground">Take a look around and add something you love.</p>
            <Link to="/" className="mt-6 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground">Browse products</Link>
          </CardContent>
        </Card>
      ) : (
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="space-y-4">
            {items.map(({ product, quantity }) => (
              <Card key={product.id} className="gap-0 p-0">
                <CardContent className="flex gap-4 p-4 sm:gap-6">
                  <Link to={`/products/${product.id}`} className="w-24 shrink-0 overflow-hidden rounded-lg bg-muted sm:w-32" aria-label={`View ${product.name}`}>
                    <img src={product.image} alt={product.name} className="aspect-square h-full w-full object-cover saturate-50" />
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{product.category}</p>
                      <Link to={`/products/${product.id}`} className="mt-1 block font-semibold hover:text-primary">{product.name}</Link>
                      <p className="mt-1 text-sm text-muted-foreground">{formatPrice(product.price)} each</p>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center rounded-lg border" aria-label={`Quantity for ${product.name}`}>
                        <Button variant="ghost" size="icon" onClick={() => updateQuantity(product.id, quantity - 1)} disabled={quantity <= 1} aria-label={`Decrease ${product.name} quantity`}><Minus aria-hidden="true" /></Button>
                        <span className="w-8 text-center text-sm" aria-live="polite">{quantity}</span>
                        <Button variant="ghost" size="icon" onClick={() => updateQuantity(product.id, quantity + 1)} disabled={quantity >= product.stock} aria-label={`Increase ${product.name} quantity`}><Plus aria-hidden="true" /></Button>
                      </div>
                      <Button variant="ghost" size="sm" onClick={() => removeItem(product.id)} aria-label={`Remove ${product.name}`}><Trash2 aria-hidden="true" /> Remove</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <Card>
            <CardHeader><CardTitle>Order summary</CardTitle></CardHeader>
            <CardContent>
              <div className="flex justify-between text-sm"><span className="text-muted-foreground">Subtotal</span><span className="font-semibold">{formatPrice(subtotal)}</span></div>
              <Separator className="my-5" />
              <div className="flex justify-between text-lg font-bold"><span>Total</span><span>{formatPrice(subtotal)}</span></div>
              <p className="mt-5 text-xs leading-5 text-muted-foreground">Demo cart only. Checkout and payment are not part of this project.</p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
