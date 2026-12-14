import { useState } from 'react'
import { Search } from 'lucide-react'
import { ProductCard } from '@/components/product-card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { products, shop } from '@/data/shop'

export function ProductListing() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const categories = ['All', ...new Set(products.map((product) => product.category))]
  const visibleProducts = products.filter((product) => {
    const matchesCategory = category === 'All' || product.category === category
    const matchesSearch = `${product.name} ${product.description}`.toLowerCase().includes(search.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <>
      <section className="bg-gradient-to-br from-accent via-background to-secondary">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">{shop.eyebrow}</span>
          <h1 className="mt-5 max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">{shop.headline}</h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">{shop.description}</p>
          <Button size="lg" className="mt-8" nativeButton={false} render={<a href="#products" />}>
            Explore products
          </Button>
        </div>
      </section>

      <section id="products" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">The collection</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight">Shop all products</h2>
            <p className="mt-2 text-sm text-muted-foreground">Six flavors, one good reason to take a break.</p>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <Input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search products" aria-label="Search products" className="pl-9" />
          </div>
        </div>
        <div className="mt-7 flex flex-wrap gap-2" aria-label="Filter by category">
          {categories.map((item) => (
            <Button key={item} variant={category === item ? 'default' : 'outline'} size="sm" onClick={() => setCategory(item)} aria-pressed={category === item}>
              {item}
            </Button>
          ))}
        </div>
        {visibleProducts.length > 0 ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleProducts.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        ) : (
          <div className="mt-8 rounded-xl border border-dashed p-12 text-center text-muted-foreground">No products match your search.</div>
        )}
      </section>
    </>
  )
}
