// Castapos · Orbit — top nav
import type { Go, View } from '../types'
import { Mark } from './Mark'

interface NavProps {
  go: Go
  view: View
  cartCount: number
  onCart: () => void
}

export function Nav({ go, view, cartCount, onCart }: NavProps) {
  const links: [View, string][] = [
    ['home', 'Kirala'],
    ['listing', 'Kategoriler'],
    ['tech', 'Teknoloji'],
    ['cycle', 'Döngü'],
  ]
  return (
    <nav className="o-nav">
      <div className="o-wrap o-nav-in">
        <div className="o-logo" onClick={() => go('home')}>
          <Mark />CASTAPOS
        </div>
        <div className="o-navlinks">
          {links.map(([k, label]) => (
            <button
              key={k}
              className={'o-navlink' + ((view === k || (k === 'listing' && view === 'listing')) ? ' on' : '')}
              onClick={() => k === 'listing' ? go('listing', 'all') : k === 'home' ? go('home') : go('listing', 'all')}
            >{label}</button>
          ))}
        </div>
        <div className="o-navr">
          <button className="o-icon" title="Ara" onClick={() => go('listing', 'all')}>⌕</button>
          <button className="o-icon" title="Favoriler">♡</button>
          <button className="o-icon o-cartbtn" title="Sepet" onClick={onCart}>
            ⛒
            {cartCount > 0 && <span className="o-cartcount">{cartCount}</span>}
          </button>
        </div>
      </div>
    </nav>
  )
}
