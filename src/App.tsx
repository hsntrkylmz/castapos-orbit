// Castapos · Orbit — app shell: router, cart, drawer, toast
import { useEffect, useRef, useState } from 'react'
import type { CartItem, CartMode, Product, View } from './types'
import { Nav } from './components/Nav'
import { Footer } from './components/Footer'
import { Home } from './views/Home'
import { Listing } from './views/Listing'
import { Detail } from './views/Detail'
import { CartDrawer } from './views/CartDrawer'

export function App() {
  const [view, setView] = useState<View>('home')
  const [cat, setCat] = useState('all')
  const [product, setProduct] = useState<Product | null>(null)
  const [cart, setCart] = useState<CartItem[]>([])
  const [cartOpen, setCartOpen] = useState(false)
  const [addedIds, setAddedIds] = useState<string[]>([])
  const [toast, setToast] = useState('')
  const toastTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const addedTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  const go = (v: View, c?: string | null, p?: Product) => {
    if (v === 'listing' && c != null) setCat(c)
    if (v === 'detail' && p) setProduct(p)
    setView(v)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  useEffect(() => { window.scrollTo({ top: 0 }) }, [view, product])

  const showToast = (msg: string) => {
    setToast(msg)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 1900)
  }

  const flashAdded = (id: string) => {
    setAddedIds(ids => ids.includes(id) ? ids : [...ids, id])
    clearTimeout(addedTimer.current)
    addedTimer.current = setTimeout(() => setAddedIds(ids => ids.filter(x => x !== id)), 1300)
  }

  const addToCart = (p: Product, mode: CartMode = 'rent', dur = 1) => {
    const key = `${p.id}__${mode}__${dur}`
    setCart(c => {
      const ex = c.find(it => it.key === key)
      if (ex) return c.map(it => it.key === key ? { ...it, qty: it.qty + 1 } : it)
      return [...c, { key, id: p.id, mode, dur, qty: 1 }]
    })
  }

  // quick add from a card
  const onAdd = (p: Product) => {
    addToCart(p, 'rent', 1)
    flashAdded(p.id)
    showToast(`${p.name} sepete eklendi`)
  }
  // configured add from detail → open drawer
  const onAddConfigured = (p: Product, mode: CartMode, dur: number) => {
    addToCart(p, mode, dur)
    showToast(`${p.name} sepete eklendi`)
    setCartOpen(true)
  }

  const cartCount = cart.reduce((s, it) => s + it.qty, 0)

  return (
    <>
      <div className="o-bar">▲ ÖNCE KİRALA — SONRA SATIN AL · İLK TAKSİTLE BAŞLA</div>
      <Nav go={go} view={view} cartCount={cartCount} onCart={() => setCartOpen(true)} />

      {view === 'home' && <Home go={go} onAdd={onAdd} addedIds={addedIds} />}
      {view === 'listing' && <Listing go={go} cat={cat} setCat={setCat} onAdd={onAdd} addedIds={addedIds} />}
      {view === 'detail' && product && <Detail p={product} go={go} onAddConfigured={onAddConfigured} />}

      <Footer go={go} />

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} cart={cart} setCart={setCart} go={go} />
      <div className={'o-toast' + (toast ? ' show' : '')}>✓ {toast}</div>
    </>
  )
}
