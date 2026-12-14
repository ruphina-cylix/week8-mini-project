import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { SiteHeader } from '@/components/site-header'
import { ProductListing } from '@/pages/product-listing'
import { ProductDetail } from '@/pages/product-detail'
import { CartPage } from '@/pages/cart-page'
import { shop } from '@/data/shop'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col">
        <SiteHeader />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<ProductListing />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="*" element={<div className="mx-auto max-w-6xl px-4 py-24 text-center"><h1 className="text-3xl font-bold">Page not found</h1><p className="mt-3 text-muted-foreground">This page does not exist.</p></div>} />
          </Routes>
        </main>
        <footer className="border-t bg-secondary/40">
          <div className="mx-auto flex max-w-6xl flex-col justify-between gap-2 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:px-6">
            <span className="font-semibold text-foreground">{shop.name}.</span>
            <span>Made for the Week 8 Mini Project · React + TypeScript</span>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  )
}

export default App
