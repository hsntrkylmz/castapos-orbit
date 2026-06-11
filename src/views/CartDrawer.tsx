// Castapos · Orbit — cart drawer
import type { Dispatch, SetStateAction } from 'react'
import { ORBIT_PRODUCTS, fmt, imgFor } from '../data'
import type { CartItem, Go } from '../types'
import { Ph } from '../components/Ph'

interface CartDrawerProps {
  open: boolean
  onClose: () => void
  cart: CartItem[]
  setCart: Dispatch<SetStateAction<CartItem[]>>
  go: Go
}

export function CartDrawer({ open, onClose, cart, setCart, go }: CartDrawerProps) {
  const prodById = (id: string) => ORBIT_PRODUCTS.find(p => p.id === id)!
  const lineTotal = (it: CartItem) => {
    const p = prodById(it.id)
    return it.mode === 'rent' ? p.rent * it.dur * it.qty : p.buy * it.qty
  }
  const subtotal = cart.reduce((s, it) => s + lineTotal(it), 0)

  const setQty = (key: string, delta: number) => {
    setCart(c => c.map(it => it.key === key ? { ...it, qty: Math.max(1, it.qty + delta) } : it))
  }
  const remove = (key: string) => setCart(c => c.filter(it => it.key !== key))

  return (
    <>
      <div className={'o-scrim' + (open ? ' open' : '')} onClick={onClose}></div>
      <aside className={'o-drawer' + (open ? ' open' : '')} aria-hidden={!open}>
        <div className="o-drawer-head">
          <h3>Sepet · {cart.reduce((s, it) => s + it.qty, 0)}</h3>
          <button className="o-icon" onClick={onClose}>✕</button>
        </div>
        <div className="o-drawer-body">
          {cart.length === 0 ? (
            <div className="o-cart-empty">
              <div className="o-mono" style={{ marginBottom: 12 }}>[ sepet boş ]</div>
              Kataloğu gezip ilk ürününü ekle.<br />
              <button className="o-btn o-btn-ghost o-btn-sm" style={{ marginTop: 18 }} onClick={() => { onClose(); go('listing', 'all') }}>Kataloğa git →</button>
            </div>
          ) : cart.map(it => {
            const p = prodById(it.id)
            return (
              <div className="o-citem" key={it.key}>
                <Ph src={imgFor(p)} className="o-citem-img" />
                <div className="o-citem-b">
                  <h6>{p.name}</h6>
                  <div className="meta">{it.mode === 'rent' ? `KİRA · ${it.dur} ay` : 'SATIN ALMA'} · {p.sku}</div>
                  <div className="pr">{fmt(lineTotal(it))}₺ {it.mode === 'rent' && <small>({fmt(p.rent)}₺/ay)</small>}</div>
                  <div className="o-qty">
                    <button onClick={() => setQty(it.key, -1)}>−</button>
                    <span>{it.qty}</span>
                    <button onClick={() => setQty(it.key, +1)}>+</button>
                    <button className="o-remove" style={{ marginLeft: 10 }} onClick={() => remove(it.key)}>kaldır</button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
        {cart.length > 0 && (
          <div className="o-drawer-foot">
            <div className="row"><span>Ara toplam</span><span>{fmt(subtotal)}₺</span></div>
            <div className="row"><span>İlk teslimat</span><span style={{ color: 'var(--acc)' }}>Ücretsiz</span></div>
            <div className="row tot"><span>Toplam</span><span>{fmt(subtotal)}₺</span></div>
            <button className="o-btn o-btn-acc o-btn-block o-btn-lg">Ödemeye geç</button>
            <p className="o-mono" style={{ fontSize: 11, color: 'var(--faint)', textAlign: 'center', marginTop: 12 }}>Kiralamada yalnızca ilk taksit tahsil edilir</p>
          </div>
        )}
      </aside>
    </>
  )
}
