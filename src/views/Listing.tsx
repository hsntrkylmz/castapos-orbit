// Castapos · Orbit — Listing view
import { useState } from 'react'
import { ORBIT_CATEGORIES, ORBIT_PRODUCTS } from '../data'
import type { Go, Product } from '../types'
import { ProductCard } from '../components/ProductCard'

type Mode = 'all' | 'rent' | 'buy'
type Sort = 'featured' | 'price-asc' | 'price-desc' | 'disc'

interface ListingProps {
  go: Go
  cat: string
  setCat: (c: string) => void
  onAdd: (p: Product) => void
  addedIds: string[]
}

export function Listing({ go, cat, setCat, onAdd, addedIds }: ListingProps) {
  const [mode, setMode] = useState<Mode>('all') // all | rent | buy
  const [sort, setSort] = useState<Sort>('featured')
  const [q, setQ] = useState('')
  const cats = ORBIT_CATEGORIES
  const all = ORBIT_PRODUCTS

  const countFor = (id: string) => id === 'all' ? all.length : all.filter(p => p.cat === id).length

  let items = all.filter(p => (cat === 'all' || p.cat === cat))
  if (mode === 'buy') items = items.filter(p => p.buy > 0)
  if (q.trim()) {
    const s = q.toLowerCase()
    items = items.filter(p => (p.name + ' ' + p.tagline).toLowerCase().includes(s))
  }
  items = [...items]
  if (sort === 'price-asc') items.sort((a, b) => a.rent - b.rent)
  if (sort === 'price-desc') items.sort((a, b) => b.rent - a.rent)
  if (sort === 'disc') items.sort((a, b) => b.disc - a.disc)

  const catName = (cats.find(c => c.id === cat) || cats[0]).name

  return (
    <div className="o-view">
      <div className="o-wrap o-listhead">
        <div className="o-crumb">
          <a onClick={() => go('home')}>Ana sayfa</a><span>/</span><span style={{ color: 'var(--ink)' }}>{catName}</span>
        </div>
        <h1 className="o-listtitle o-h">{catName}</h1>
        <p className="o-listsub">Kirala, evinde dene, beğenirsen satın al. Tüm kiralamalar sigortalıdır.</p>

        <div className="o-toolbar">
          <span className="o-count o-mono">{items.length} ürün</span>
          <div className="o-sort">
            <input className="o-select" style={{ width: 200 }} placeholder="Ara…" value={q} onChange={e => setQ(e.target.value)} />
            <select className="o-select" value={sort} onChange={e => setSort(e.target.value as Sort)}>
              <option value="featured">Öne çıkanlar</option>
              <option value="price-asc">Kira: artan</option>
              <option value="price-desc">Kira: azalan</option>
              <option value="disc">En çok indirim</option>
            </select>
          </div>
        </div>
      </div>

      <div className="o-wrap o-layout">
        <aside className="o-filters">
          <div className="o-fgroup">
            <h6>KATEGORİ</h6>
            <div className="o-fcat">
              {cats.map(c => (
                <button key={c.id} className={c.id === cat ? 'on' : ''} onClick={() => setCat(c.id)}>
                  {c.name}<span className="num">{countFor(c.id)}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="o-fgroup">
            <h6>EDİNME ŞEKLİ</h6>
            <div className="o-modes">
              {([['all', 'Tümü'], ['rent', 'Kiralık'], ['buy', 'Satın alınabilir']] as [Mode, string][]).map(([k, l]) => (
                <label className="o-mode" key={k}>
                  <input type="radio" name="mode" checked={mode === k} onChange={() => setMode(k)} />{l}
                </label>
              ))}
            </div>
          </div>
          <div className="o-fgroup">
            <h6>AVANTAJ</h6>
            <p style={{ fontSize: 13, color: 'var(--mut)', lineHeight: 1.6 }}>İlk taksitle başla · Sigortalı teslimat · 24 saatte iade toplama · Kart limitini bloke etmeyiz.</p>
          </div>
        </aside>

        <div>
          {items.length === 0 ? (
            <div className="o-empty">
              <div className="o-mono" style={{ marginBottom: 10 }}>[ sonuç yok ]</div>
              Bu filtrelerle ürün bulunamadı. Filtreleri değiştirmeyi dene.
            </div>
          ) : (
            <div className="o-prods cols3">
              {items.map(p => (
                <ProductCard key={p.id} p={p} onOpen={() => go('detail', null, p)} onAdd={onAdd} added={addedIds.includes(p.id)} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
