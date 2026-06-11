// Castapos · Orbit prototype — product catalog & categories
import type { Category, Product } from './types'

export const ORBIT_CATEGORIES: Category[] = [
  { id: 'all', name: 'Tüm Ürünler' },
  { id: 'kosu', name: 'Koşu Bantları' },
  { id: 'yuruyus', name: 'Yürüyüş Bantları' },
  { id: 'bisiklet', name: 'Bisiklet' },
  { id: 'kurek', name: 'Kürek' },
  { id: 'fitness', name: 'Fitness' },
  { id: 'scooter', name: 'Scooter' },
  { id: 'elektronik', name: 'Elektronik' },
  { id: 'temizlik', name: 'Temizlik' },
]

// rent = aylık kira (₺), buy = satış (₺, 0 = satışta değil), img = placeholder etiketi
export const ORBIT_PRODUCTS: Product[] = [
  { id: 'wero-ai', sku: 'SPR170', cat: 'bisiklet', name: 'Wero AI Bike Home', tagline: 'Yapay zekâ destekli akıllı kondisyon bisikleti', rent: 2750, buy: 38000, disc: 35, badge: 'AI',
    img: 'akıllı kondisyon bisikleti', specs: [['Mod', 'Coaching · Training · Racing'], ['Teknoloji', 'VR · AR · Auto-cadence'], ['Direnç', 'Manyetik · 32 kademe'], ['Bağlantı', 'Bluetooth · Wi-Fi']],
    highlights: ['Gerçek zamanlı VR rota', 'Otomatik kadans ayarı', 'Uygulama ile antrenman koçu'] },
  { id: 'voit-astra', sku: 'SPR085', cat: 'kosu', name: 'Voit Astra Koşu Bandı', tagline: 'Üst düzey motor, akıllı dokunmatik ekran', rent: 3580, buy: 31000, disc: 25, badge: 'PRO',
    img: 'profesyonel koşu bandı', specs: [['Motor', '6.0 hp DC'], ['Hız', '1–18 km/s'], ['Eğim', 'Otomatik · 15 kademe'], ['Ekran', '10" dokunmatik']],
    highlights: ['Sessiz B-Tech süspansiyon', 'Wi-Fi yayın desteği', 'Katlanabilir gövde'] },
  { id: 'walkingpad-r2', sku: 'SPR152', cat: 'yuruyus', name: 'WalkingPad R2 Pro', tagline: 'Katlanabilir yürüme & koşu bandı', rent: 1800, buy: 24900, disc: 20, badge: null,
    img: 'katlanır yürüyüş bandı', specs: [['Hız', '0.5–10 km/s'], ['Katlama', '%180 dikey katlanır'], ['Ağırlık', 'Yalnızca 36 kg'], ['Kontrol', 'Uzaktan kumanda + uygulama']],
    highlights: ['Masa altına gizlenir', 'Sessiz motor', 'Kumanda ile hız kontrolü'] },
  { id: 'walkingpad-g1', sku: 'SPR153', cat: 'yuruyus', name: 'WalkingPad G1', tagline: 'Yürüme ve koşu için çift mod', rent: 4370, buy: 0, disc: 15, badge: null,
    img: 'çift modlu yürüyüş bandı', specs: [['Hız', '0.5–12 km/s'], ['Mod', 'Yürü / Koş'], ['Ekran', 'LED durum'], ['Katlama', 'Dikey']],
    highlights: ['Yüksek tork motor', 'Geniş yürüyüş bandı', 'Akıllı hız hafızası'] },
  { id: 'segway-f2pro', sku: 'SPR-Y', cat: 'scooter', name: 'Segway Ninebot F2 Pro', tagline: 'Premium elektrikli scooter', rent: 2100, buy: 29500, disc: 0, badge: 'YENİ',
    img: 'elektrikli scooter', specs: [['Menzil', '40 km'], ['Hız', '25 km/s'], ['Lastik', '10" tübeless'], ['Fren', 'Çift · E-ABS']],
    highlights: ['Çift amortisör', 'Uygulama kilidi', 'LED gösterge paneli'] },
  { id: 'onvo-rx4', sku: 'SPR-V', cat: 'scooter', name: 'Onvo Rx-4 Scooter', tagline: 'Yüksek performans elektrikli scooter', rent: 13350, buy: 0, disc: 11, badge: null,
    img: 'performans scooter', specs: [['Menzil', '75 km'], ['Hız', '45 km/s'], ['Motor', 'Çift 1000W'], ['Lastik', '11" off-road']],
    highlights: ['Çift motor torku', 'Off-road lastikler', 'Hidrolik amortisör'] },
  { id: 'voit-venus', sku: 'SPR065', cat: 'fitness', name: 'Voit Venüs Spin Bike', tagline: 'Profesyonel cycling deneyimi', rent: 1330, buy: 30000, disc: 65, badge: null,
    img: 'spin bike', specs: [['Volan', 'Ağır · 18 kg'], ['Direnç', 'Sürtünmeli'], ['Sele', 'Çift yönlü ayar'], ['Ekran', 'LCD monitör']],
    highlights: ['Stüdyo hissi', 'Sessiz sürüş', 'Sağlam çelik gövde'] },
  { id: 'btwin-fold500', sku: 'SPR-QQQ', cat: 'bisiklet', name: 'Btwin Fold 500', tagline: 'Katlanır şehir bisikleti', rent: 3360, buy: 0, disc: 66, badge: null,
    img: 'katlanır bisiklet', specs: [['Vites', '6 vites'], ['Katlama', '20 saniye'], ['Tekerlek', '20"'], ['Ağırlık', '13 kg']],
    highlights: ['Metroya sığar', 'Hızlı katlama', 'Şehir içi çevik'] },
  { id: 'itiwit-x100', sku: 'SPR171-OV', cat: 'kurek', name: 'ITIWIT X100 SUP Board', tagline: 'Şişme touring SUP board', rent: 3400, buy: 0, disc: 15, badge: 'YENİ',
    img: 'sup board', specs: [['Boy', '3.20 m'], ['Taşıma', '120 kg'], ['Set', 'Pompa + kürek + çanta'], ['Şişirme', '15 dk']],
    highlights: ['Sırt çantasında taşı', 'Sağlam çift katman', 'Başlangıç dostu'] },
  { id: 'domyos-el120', sku: 'SPR501', cat: 'fitness', name: 'Domyos EL120 Eliptik', tagline: 'Ev tipi eliptik kondisyon aleti', rent: 1470, buy: 0, disc: 73, badge: null,
    img: 'eliptik bisiklet', specs: [['Program', '12 program'], ['Direnç', '8 kademe'], ['Volan', '7 kg'], ['Konsol', 'Nabız sensörlü']],
    highlights: ['Tüm vücut antrenmanı', 'Sessiz manyetik direnç', 'Kompakt ayak izi'] },
  { id: 'voit-at2000', sku: 'SPR095', cat: 'fitness', name: 'Voit AT2000 Yatay Bisiklet', tagline: 'Ergonomik yatay kondisyon bisikleti', rent: 2765, buy: 56000, disc: 40, badge: null,
    img: 'yatay kondisyon bisikleti', specs: [['Direnç', '16 kademe manyetik'], ['Sele', 'Sırt destekli'], ['Program', '19 program'], ['Ekran', 'LCD']],
    highlights: ['Bele dost oturuş', 'Düşük etkili kardiyo', 'Sağlam çerçeve'] },
  { id: 'karcher-puzzi', sku: 'SPR-V2', cat: 'temizlik', name: 'Kärcher Puzzi 8/1', tagline: 'Profesyonel halı & koltuk yıkama', rent: 5000, buy: 0, disc: 29, badge: null,
    img: 'halı yıkama makinesi', specs: [['Tank', '8 L'], ['Sprey', '1 L/dk'], ['Kullanım', 'Profesyonel'], ['Aksesuar', 'El başlığı dahil']],
    highlights: ['Derinlemesine temizlik', 'Hızlı kuruma', 'Pro performans'] },
  { id: 'bissell-proheat', sku: 'SPR-G2', cat: 'temizlik', name: 'Bissell ProHeat 2X', tagline: 'Halı & koltuk yıkama makinesi', rent: 3500, buy: 0, disc: 20, badge: null,
    img: 'halı yıkama makinesi', specs: [['Isıtma', 'HeatWave teknolojisi'], ['Tank', 'Çift tank'], ['Fırça', 'Döner fırça'], ['Mod', 'Derin temizlik']],
    highlights: ['Sıcak su ile yıkar', 'Leke sökücü', 'Geniş temizlik başlığı'] },
  { id: 'kuba-speed-pro', sku: 'SPR-T', cat: 'bisiklet', name: 'Kuba Speedlight Pro', tagline: 'Elektrikli katlanabilir bisiklet', rent: 4800, buy: 0, disc: 13, badge: null,
    img: 'elektrikli bisiklet', specs: [['Menzil', '60 km'], ['Motor', '250W'], ['Katlama', 'Hızlı'], ['Batarya', 'Çıkarılabilir']],
    highlights: ['Pedal asistı', 'Şehir + kırsal', 'Şarjı eve al'] },
  { id: 'hattrick-expert', sku: 'SPR302', cat: 'kosu', name: 'Hattrick Expert-Pro Smart', tagline: 'Yeni nesil akıllı koşu bandı', rent: 2150, buy: 0, disc: 50, badge: null,
    img: 'akıllı koşu bandı', specs: [['Motor', '4.0 hp'], ['Hız', '1–16 km/s'], ['Ekran', 'Akıllı dokunmatik'], ['Eğim', 'Otomatik']],
    highlights: ['Uygulama senkronu', 'Antrenman programları', 'Katlanır tasarım'] },
  { id: 'domyos-trambolin', sku: 'SPR-Y3', cat: 'fitness', name: 'Domyos Trambolin 100', tagline: 'Ev tipi fitness trambolini', rent: 300, buy: 0, disc: 25, badge: 'UYGUN',
    img: 'fitness trambolini', specs: [['Çap', '100 cm'], ['Taşıma', '100 kg'], ['Yay', 'Elastik bant'], ['Tutamak', 'Sökülebilir']],
    highlights: ['Eğlenceli kardiyo', 'Eklem dostu', 'Az yer kaplar'] },
  { id: 'voit-woodway', sku: 'SPR-BC', cat: 'yuruyus', name: 'Voit Woodway Ultra', tagline: 'Ultra ince kumandalı yürüyüş bandı', rent: 1600, buy: 0, disc: 20, badge: null,
    img: 'ince yürüyüş bandı', specs: [['Kalınlık', 'Ultra ince'], ['Kontrol', 'Uzaktan kumanda'], ['Hız', '1–6 km/s'], ['Yüzey', 'Kaymaz']],
    highlights: ['Kanepe altına girer', 'Sessiz çalışma', 'Anında kullanıma hazır'] },
  { id: 'xiaomi-pro2', sku: 'SPR-V3', cat: 'scooter', name: 'Xiaomi Mi Pro 2', tagline: 'Günlük şehir scooteri', rent: 1900, buy: 0, disc: 0, badge: null,
    img: 'şehir scooteri', specs: [['Menzil', '45 km'], ['Hız', '25 km/s'], ['Lastik', '8.5"'], ['Ekran', 'LED']],
    highlights: ['Güvenilir günlük sürüş', 'Katlanır gövde', 'Uygulama desteği'] },
]

// kısa para biçimi: 2750 -> "2.750"
export const fmt = (n: number): string => n.toLocaleString('tr-TR')

// image path for a product
export const imgFor = (p: Product): string => `${import.meta.env.BASE_URL}images/p-${p.id}.jpg`
