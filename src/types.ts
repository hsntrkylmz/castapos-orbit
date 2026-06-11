// Castapos · Orbit — shared types

export interface Category {
  id: string
  name: string
}

export type Spec = [string, string]

export interface Product {
  id: string
  sku: string
  cat: string
  name: string
  tagline: string
  rent: number // aylık kira (₺)
  buy: number // satış (₺, 0 = satışta değil)
  disc: number
  badge: string | null
  img: string // placeholder etiketi
  specs: Spec[]
  highlights: string[]
}

export type View = 'home' | 'listing' | 'detail' | 'tech' | 'cycle'

export type Go = (v: View, c?: string | null, p?: Product) => void

export type CartMode = 'rent' | 'buy'

export interface CartItem {
  key: string
  id: string
  mode: CartMode
  dur: number
  qty: number
}
