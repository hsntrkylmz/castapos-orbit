// Castapos · Orbit — product card
import { fmt, imgFor } from '../data'
import type { Product } from '../types'
import { Ph } from './Ph'

interface ProductCardProps {
  p: Product
  onOpen: (p: Product) => void
  onAdd: (p: Product) => void
  added: boolean
}

export function ProductCard({ p, onOpen, onAdd, added }: ProductCardProps) {
  return (
    <div className="o-card" onClick={() => onOpen(p)}>
      <Ph src={imgFor(p)} className="o-card-img">
        <span className="o-sku">{p.sku}</span>
        {p.badge && <span className="o-badge">{p.badge}</span>}
        {p.disc > 0 && <span className="o-disc">-%{p.disc}</span>}
      </Ph>
      <div className="o-card-b">
        <h5>{p.name}</h5>
        <div className="sub">{p.tagline}</div>
        <div className="o-price">
          <div>
            <b>{fmt(p.rent)}₺<small> /ay</small></b>
            {p.buy > 0 && <div className="buy">{fmt(p.buy)}₺ satış</div>}
          </div>
          <button
            className={'o-addbtn' + (added ? ' added' : '')}
            onClick={(e) => { e.stopPropagation(); onAdd(p) }}
            title="Sepete ekle"
          >{added ? '✓' : '+'}</button>
        </div>
      </div>
    </div>
  )
}
