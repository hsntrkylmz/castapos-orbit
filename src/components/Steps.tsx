// Castapos · Orbit — "nasıl çalışır" steps
export const ORBIT_STEPS: [string, string][] = [
  ['SEÇ', 'Ürünü seç, sigortalı kiralamayı tek dokunuşla başlat.'],
  ['ÖDE', 'İlk taksit yeter. Kart limitini bloke etmeyiz.'],
  ['KULLAN', 'Evinde test et. Yükselt, satın al ya da iade et.'],
  ['İADE', 'Planlı iade. Toplar, yeniler, döngüye sokarız.'],
]

export function Steps() {
  return (
    <div className="o-steps">
      {ORBIT_STEPS.map((s, i) => (
        <div className="o-step" key={s[0]}>
          <div className="n">0{i + 1}</div>
          <h4>{s[0]}</h4>
          <p>{s[1]}</p>
        </div>
      ))}
    </div>
  )
}
