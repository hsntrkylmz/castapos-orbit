// Castapos · Orbit — Detail view
import { useState } from 'react'
import { ORBIT_CATEGORIES, ORBIT_PRODUCTS, fmt, imgFor } from '../data'
import type { CartMode, Go, Product } from '../types'
import { Ph } from '../components/Ph'
import { ProductCard } from '../components/ProductCard'

const DURATIONS: [number, string][] = [[1, '1 ay'], [3, '3 ay'], [6, '6 ay'], [12, '12 ay']]

interface DetailProps {
  p: Product
  go: Go
  onAddConfigured: (p: Product, mode: CartMode, dur: number) => void
}

export function Detail({ p, go, onAddConfigured }: DetailProps) {
  const [mode, setMode] = useState<CartMode>('rent') // rent | buy
  const [dur, setDur] = useState(3)
  const [thumb, setThumb] = useState(0)
  const canBuy = p.buy > 0

  const total = mode === 'rent' ? p.rent * dur : p.buy
  const related = ORBIT_PRODUCTS.filter(x => x.cat === p.cat && x.id !== p.id).slice(0, 3)
  const relatedFinal = related.length ? related : ORBIT_PRODUCTS.filter(x => x.id !== p.id).slice(0, 3)

  const positions = ['center', 'left center', 'right center', 'center']

  return (
    <div className="o-view">
      <div className="o-wrap">
        <div className="o-detail">
          <div className="o-gallery">
            <Ph src={imgFor(p)} className="o-gal-main" pos={positions[thumb]} />
            <div className="o-gal-thumbs">
              {positions.map((pp, i) => (
                <div key={i} className={'o-gal-thumb o-ph o-ph-img' + (i === thumb ? ' on' : '')}
                  style={{ backgroundImage: `url("${imgFor(p)}")`, backgroundPosition: pp, backgroundSize: i === 3 ? '160%' : 'cover' }}
                  onClick={() => setThumb(i)}>
                </div>
              ))}
            </div>
          </div>

          <div className="o-dinfo">
            <div className="o-crumb">
              <a onClick={() => go('home')}>Ana sayfa</a><span>/</span>
              <a onClick={() => go('listing', p.cat)}>{(ORBIT_CATEGORIES.find(c => c.id === p.cat) || {}).name}</a><span>/</span>
              <span className="o-mono" style={{ color: 'var(--acc)' }}>{p.sku}</span>
            </div>
            <h1 className="o-h">{p.name}</h1>
            <p className="o-dtag">{p.tagline}</p>

            <div className="o-dhl">
              {p.highlights.map(h => <div key={h}><span className="tick">✓</span>{h}</div>)}
            </div>

            <div className="o-mode-toggle">
              <button className={'o-mt' + (mode === 'rent' ? ' on' : '')} onClick={() => setMode('rent')}>
                <div className="lab">KİRALA</div>
                <div className="val">{fmt(p.rent)}₺<small> /ay</small></div>
              </button>
              <button
                className={'o-mt' + (mode === 'buy' ? ' on' : '') + (canBuy ? '' : ' disabled')}
                onClick={() => canBuy && setMode('buy')}
              >
                <div className="lab">SATIN AL</div>
                <div className="val">{canBuy ? fmt(p.buy) + '₺' : 'Yakında'}</div>
              </button>
            </div>

            {mode === 'rent' && (
              <div className="o-dur">
                <h6>KİRALAMA SÜRESİ</h6>
                <div className="o-durrow">
                  {DURATIONS.map(([m, l]) => (
                    <button key={m} className={'o-durbtn' + (dur === m ? ' on' : '')} onClick={() => setDur(m)}>{l}</button>
                  ))}
                </div>
              </div>
            )}

            <div className="o-buybar">
              <div className="total">
                <div className="lab">{mode === 'rent' ? `TOPLAM · ${dur} AY` : 'SATIN ALMA'}</div>
                <div className="amt">{fmt(total)}₺{mode === 'rent' && <small> ({fmt(p.rent)}₺/ay)</small>}</div>
              </div>
              <button className="o-btn o-btn-acc o-btn-lg" onClick={() => onAddConfigured(p, mode, dur)}>Sepete ekle</button>
            </div>

            <p style={{ fontSize: 13, color: 'var(--mut)', marginTop: 16 }} className="o-mono">
              ✦ Sigortalı teslimat · ✦ İlk taksitle başla · ✦ 24 saatte iade toplama
            </p>
          </div>
        </div>

        <div className="o-specs">
          <span className="o-kick">// TEKNİK ÖZELLİKLER</span>
          <dl className="o-spectable">
            {p.specs.map(([k, v]) => (
              <div className="o-specrow" key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </div>

        <section className="o-section" style={{ paddingBottom: 24 }}>
          <div className="o-sechead-row">
            <div><span className="o-kick">// BENZER ÜRÜNLER</span><h2 className="o-sechead o-h">Bunları da dene</h2></div>
          </div>
          <div className="o-prods cols3">
            {relatedFinal.map(rp => (
              <ProductCard key={rp.id} p={rp} onOpen={() => go('detail', null, rp)} onAdd={(x) => onAddConfigured(x, 'rent', 1)} added={false} />
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
