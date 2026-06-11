// Castapos · Orbit — footer
import type { Go } from '../types'

interface FooterProps {
  go: Go
}

export function Footer({ go }: FooterProps) {
  return (
    <footer className="o-foot">
      <div className="o-wrap">
        <div className="o-foot-in">
          <div className="lead o-h">CASTAPOS — <em>erişim her şey.</em></div>
          <div className="o-foot-cols">
            <div className="col">
              <div>KEŞFET</div>
              <a onClick={() => go('listing', 'all')}>Kirala</a>
              <a onClick={() => go('listing', 'all')}>Kategoriler</a>
              <a onClick={() => go('home')}>Trend</a>
            </div>
            <div className="col">
              <div>ŞİRKET</div>
              <a onClick={() => go('home')}>Hakkımızda</a>
              <a onClick={() => go('home')}>Döngü</a>
              <a onClick={() => go('home')}>Blog</a>
            </div>
            <div className="col">
              <div>DESTEK</div>
              <a onClick={() => go('home')}>SSS</a>
              <a onClick={() => go('home')}>İletişim</a>
              <a onClick={() => go('home')}>Canlı destek</a>
            </div>
          </div>
        </div>
        <div className="o-foot-bottom">
          <span>© 2026 Castapos · prototip</span>
          <span>Levent, İstanbul · Newport Beach, CA</span>
        </div>
      </div>
    </footer>
  )
}
