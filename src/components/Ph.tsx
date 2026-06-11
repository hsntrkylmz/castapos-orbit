// Castapos · Orbit — striped placeholder panel, or image panel when src given
import type { ReactNode } from 'react'

interface PhProps {
  label?: string
  className?: string
  children?: ReactNode
  accent?: boolean
  src?: string
  pos?: string
}

export function Ph({ label, className = '', children, accent = false, src, pos = 'center' }: PhProps) {
  if (src) {
    return (
      <div className={'o-ph o-ph-img ' + className} style={{ backgroundImage: `url("${src}")`, backgroundPosition: pos }}>
        <span className="o-ph-tint"></span>
        {children}
      </div>
    )
  }
  return (
    <div className={'o-ph ' + className}>
      <span className="o-ph-grid"></span>
      {children}
      {label && <span className="o-ph-lab" style={accent ? { color: 'var(--acc)' } : undefined}>[ {label} ]</span>}
    </div>
  )
}
