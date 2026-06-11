// Castapos · Orbit — Home view
import { ORBIT_CATEGORIES, ORBIT_PRODUCTS } from '../data'
import type { Go, Product } from '../types'
import { Ph } from '../components/Ph'
import { ProductCard } from '../components/ProductCard'
import { Steps } from '../components/Steps'

interface HomeProps {
  go: Go
  onAdd: (p: Product) => void
  addedIds: string[]
}

export function Home({ go, onAdd, addedIds }: HomeProps) {
  const cats = ORBIT_CATEGORIES.filter(c => c.id !== 'all')
  const trending = ORBIT_PRODUCTS.slice(0, 4)
  return (
    <div className="o-view">
      <header className="o-hero">
        <span className="o-hero-grid"></span>
        <div className="o-wrap o-hero-in">
          <div>
            <span className="o-eyebrow"><span className="dot"></span>ERİŞİM EKONOMİSİ · {ORBIT_PRODUCTS.length}+ ÜRÜN ÇEVRİMİÇİ</span>
            <h1 className="o-h">Sahip olmak<br />eski moda.<br /><em>Erişim her şey.</em></h1>
            <p>En yeni spor ve teknoloji ekipmanını kirala, evinde test et — beğenirsen satın al, beğenmezsen döngüye geri ver.</p>
            <div className="o-hero-btns">
              <button className="o-btn o-btn-acc o-btn-lg" onClick={() => go('listing', 'all')}>Kiralamaya başla</button>
              <button className="o-btn o-btn-ghost o-btn-lg" onClick={() => go('listing', 'all')}>Kataloğu gez →</button>
            </div>
            <div className="o-hero-stat">
              <div className="o-statc"><b>447+</b><span>ÜRÜN</span></div>
              <div className="o-statc"><b>%92</b><span>MEMNUNİYET</span></div>
              <div className="o-statc"><b>0₺</b><span>PEŞİNAT</span></div>
            </div>
          </div>
          <Ph src={`${import.meta.env.BASE_URL}images/p-wero-ai.jpg`} className="o-hero-ph" accent>
            <div className="o-hud">CANLI<b>2.750₺/ay</b>WERO AI BIKE</div>
          </Ph>
        </div>
      </header>

      <section className="o-section" style={{ paddingTop: 0 }}>
        <div className="o-wrap">
          <span className="o-kick">// NASIL ÇALIŞIR</span>
          <h2 className="o-sechead o-h">Dört adım. Sıfır risk.</h2>
          <Steps />
        </div>
      </section>

      <section className="o-section" style={{ paddingTop: 0 }}>
        <div className="o-wrap">
          <span className="o-kick">// KATEGORİLER</span>
          <h2 className="o-sechead o-h">Tüm envanter, tek dokunuş.</h2>
          <div className="o-cats">
            {cats.map(c => (
              <button className="o-chip" key={c.id} onClick={() => go('listing', c.id)}>
                <span className="d"></span>{c.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="o-section" style={{ paddingTop: 0 }}>
        <div className="o-wrap">
          <div className="o-sechead-row">
            <div>
              <span className="o-kick">// ÖNE ÇIKANLAR</span>
              <h2 className="o-sechead o-h">Bu hafta trend</h2>
            </div>
            <button className="o-btn o-btn-ghost" onClick={() => go('listing', 'all')}>Tümü →</button>
          </div>
          <div className="o-prods">
            {trending.map(p => (
              <ProductCard key={p.id} p={p} onOpen={() => go('detail', null, p)} onAdd={onAdd} added={addedIds.includes(p.id)} />
            ))}
          </div>
        </div>
      </section>

      <section className="o-section" style={{ paddingTop: 0 }}>
        <div className="o-wrap">
          <div className="o-circ">
            <div>
              <h3 className="o-h">Kapalı döngü.<br /><em>Açık gelecek.</em></h3>
              <p>Her ürün toplanır, yenilenir ve yeniden devreye girer. Daha az üretim, daha az atık — ölçülebilir etki.</p>
              <button className="o-btn o-btn-acc o-btn-lg" style={{ marginTop: 28 }} onClick={() => go('listing', 'all')}>Etkiyi gör →</button>
            </div>
            <div className="o-circ-grid">
              <div className="o-ci"><b>12.4t</b><span>GERİ KAZANIM</span></div>
              <div className="o-ci"><b>%68</b><span>YENİDEN KİRALAMA</span></div>
              <div className="o-ci"><b>3.1x</b><span>ÜRÜN ÖMRÜ</span></div>
              <div className="o-ci"><b>24s</b><span>İADE TOPLAMA</span></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
