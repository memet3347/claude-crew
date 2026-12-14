export const meta = {
  name: 'is-firsati-arastirma',
  description: 'Türkiye odaklı iş fırsatı araştırma hattı: kategori keşfi → eleme → derin araştırma → çürütme → puanlı rapor',
  whenToUse: 'Yeni iş/ürün fikri araştırması; args ile konu, kategoriler, kısıtlar, hariç listesi ve çıktı yolu verilir',
  phases: [
    { title: 'Keşif', detail: 'her kategori için fikir avcısı' },
    { title: 'Derin Araştırma', detail: 'finalist başına rakip, talep, birim ekonomi' },
    { title: 'Çürütme', detail: 'bağımsız eleştirmen iddiaları çürütmeye çalışır' },
    { title: 'Rapor', detail: 'ağırlıklı puan + sentez raporu' },
  ],
}

const A = args || {}
const TARIH = A.tarih || 'bugünün tarihi (ortamından öğren)'
const KONU = A.konu || "Türkiye'de başlatılabilecek iş fırsatları"
const KISIT = A.kisitlar || '1-3 kişilik, yazılım ağırlıklı ekip; başlangıç sermayesi 100.000 TL altı'
const HARIC = (A.haric || []).join(', ')
const CIKTI = A.cikti
const TOPN = A.topN || 6
const KATEGORILER = A.kategoriler || [
  { key: 'yazilim', ad: 'B2B SaaS / yazılım / API / veri ürünü' },
  { key: 'mobil', ad: 'Mobil uygulama / B2C abonelik veya reklam gelirli (oyun hariç)' },
  { key: 'eticaret', ad: 'E-ticaret / niş ürün / private label / mikro ihracat / dropshipping' },
  { key: 'hizmet', ad: 'Hizmet, AI otomasyon ajansı, entegrasyon hizmeti, dijital ürün (şablon, kurs, bülten, topluluk)' },
]

const ORTAK = `Bugün ${TARIH}. Hiçbir dosya oluşturma/değiştirme (aksi söylenmedikçe); WebSearch/WebFetch ile araştır (WebSearch ertelenmiş araçsa önce ToolSearch ile "select:WebSearch,WebFetch" yükle).
Kısıtlar: ${KISIT}.
Hariç (zaten incelendi/elendi, ÖNERME): ${HARIC || '-'}. Kripto/token, kumar, bahis, yetişkin içerik, scraping ile ToS ihlali, lisans gerektiren finansal hizmetler hariç.
Kalite kuralları: "rakip yok" demeden önce en az 4 farklı Türkçe ve İngilizce sorguyla ara (program/yazılım/uygulama/hizmet/fiyat varyasyonları, App Store/Google Play, Trendyol/Etsy/Amazon gibi kanallar). Doğrulayamadığın rakamı "tahmini" diye işaretle; uydurma kaynak/rakam YAZMA. Tüm metinler Türkçe.`

const ADAY = {
  type: 'object',
  properties: {
    fikirler: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          ad: { type: 'string' },
          ozet: { type: 'string' },
          hedefMusteri: { type: 'string' },
          gelirModeli: { type: 'string' },
          nedenSimdi: { type: 'string' },
          baslangicMaliyetiTL: { type: 'number' },
          ilkGelirHafta: { type: 'number' },
          bilinenRakipler: { type: 'array', items: { type: 'string' } },
          puan: { type: 'number', description: '1-10, kısıtlara uygunluk ve fırsat gücü' },
          kaynaklar: { type: 'array', items: { type: 'string' } },
        },
        required: ['ad', 'ozet', 'hedefMusteri', 'gelirModeli', 'nedenSimdi', 'puan', 'bilinenRakipler'],
      },
    },
  },
  required: ['fikirler'],
}

const PUANLAR = {
  type: 'object',
  properties: {
    talep: { type: 'number' }, bosluk: { type: 'number' }, maliyet: { type: 'number' },
    hiz: { type: 'number' }, ekipUyumu: { type: 'number' }, hukuk: { type: 'number' }, doviz: { type: 'number' },
  },
  required: ['talep', 'bosluk', 'maliyet', 'hiz', 'ekipUyumu', 'hukuk', 'doviz'],
}

const DERIN = {
  type: 'object',
  properties: {
    ad: { type: 'string' },
    ozet: { type: 'string' },
    talepKanitlari: { type: 'array', items: { type: 'object', properties: { iddia: { type: 'string' }, kaynak: { type: 'string' } }, required: ['iddia', 'kaynak'] } },
    rakipler: { type: 'array', items: { type: 'object', properties: { ad: { type: 'string' }, url: { type: 'string' }, fiyat: { type: 'string' }, zayiflik: { type: 'string' } }, required: ['ad'] } },
    doygunluk: { type: 'string', enum: ['bos', 'az', 'orta', 'kalabalik', 'doygun'] },
    farklilasma: { type: 'string' },
    birimEkonomi: { type: 'string', description: 'fiyat, maliyet, brüt marj, müşteri edinme kanalı ve tahmini CAC, başabaş' },
    baslangicMaliyetiTL: { type: 'number' },
    ilkGelirHafta: { type: 'number' },
    hukukiRiskler: { type: 'array', items: { type: 'string' } },
    ilk30Gun: { type: 'array', items: { type: 'string' } },
    ilkMusteriKanali: { type: 'string' },
    puanlar: PUANLAR,
    kaynaklar: { type: 'array', items: { type: 'string' } },
  },
  required: ['ad', 'ozet', 'rakipler', 'doygunluk', 'birimEkonomi', 'ilk30Gun', 'puanlar'],
}

const HUKUM = {
  type: 'object',
  properties: {
    curutulenIddialar: { type: 'array', items: { type: 'object', properties: { iddia: { type: 'string' }, neden: { type: 'string' }, kaynak: { type: 'string' } }, required: ['iddia', 'neden'] } },
    kacirilanRakipler: { type: 'array', items: { type: 'object', properties: { ad: { type: 'string' }, url: { type: 'string' }, fiyat: { type: 'string' } }, required: ['ad'] } },
    duzeltilmisDoygunluk: { type: 'string', enum: ['bos', 'az', 'orta', 'kalabalik', 'doygun'] },
    duzeltilmisPuanlar: PUANLAR,
    karar: { type: 'string', enum: ['GUCLU', 'NISLE_GIR', 'ZAYIF', 'GIRME'] },
    gerekce: { type: 'string' },
  },
  required: ['curutulenIddialar', 'kacirilanRakipler', 'duzeltilmisDoygunluk', 'duzeltilmisPuanlar', 'karar', 'gerekce'],
}

const AGIRLIK = { talep: 0.22, bosluk: 0.18, maliyet: 0.14, hiz: 0.16, ekipUyumu: 0.14, hukuk: 0.10, doviz: 0.06 }
const skor = p => Math.round(Object.keys(AGIRLIK).reduce((s, k) => s + (Number(p[k]) || 0) * AGIRLIK[k], 0) * 10) / 10

// 1) Keşif — her kategori paralel (barrier: eleme tüm adayları birlikte görmeli)
phase('Keşif')
const kesif = await parallel(KATEGORILER.map(k => () =>
  agent(`Sen ${k.ad} alanında fırsat avcısısın. Konu: ${KONU}.
${ORTAK}
Görev: Bu kategoride Türkiye'de (veya Türkiye'den globale) şu an başlatılabilecek 4 somut, birbirinden farklı fırsat bul. Trend sinyallerine bak (Google Trends, Ekşi Sözlük/Reddit/şikayetvar şikayetleri, yeni mevzuat, Trendyol/Etsy en çok satanlar, Product Hunt, Webrazzi/Egirisim haberleri, iş ilanları). Her biri için gerçek bir talep sinyali ve kaynağı ver. Kısıtlara uymayanları (yüksek sermaye, büyük ekip, lisans) eleyerek öner.`,
    { label: `keşif:${k.key}`, phase: 'Keşif', schema: ADAY })
    .then(r => (r ? r.fikirler.map(f => ({ ...f, kategori: k.ad, kkey: k.key })) : []))
))
const adaylar = kesif.filter(Boolean).flat()
const gorulen = new Set()
const tekil = adaylar.filter(f => { const key = f.ad.toLowerCase().replace(/[^a-z0-9çğıöşü]/g, ''); if (gorulen.has(key)) return false; gorulen.add(key); return true })
tekil.sort((a, b) => b.puan - a.puan)
// Kategori çeşitliliği yalnızca yerlerin yarısını garanti eder (en iyi kategoriler önce); kalanı saf puanla dolar
const secilen = []
const CESIT = Math.ceil(TOPN / 2)
const katEnIyi = KATEGORILER.map(k => tekil.find(x => x.kkey === k.key)).filter(Boolean).sort((a, b) => b.puan - a.puan)
for (const f of katEnIyi) { if (secilen.length >= CESIT) break; secilen.push(f) }
for (const f of tekil) { if (secilen.length >= TOPN) break; if (!secilen.includes(f)) secilen.push(f) }
const elenen = tekil.filter(f => !secilen.includes(f))
log(`${adaylar.length} aday bulundu, ${tekil.length} tekil; ${secilen.length} finalist derin araştırmaya gidiyor, ${elenen.length} aday elendi (raporda listelenecek).`)

// 2-3) Derin araştırma → çürütme, finalist başına pipeline
const sonuclar = await pipeline(secilen,
  f => agent(`Sen derinlemesine araştırma yapan bir iş analistisin. Fikir: "${f.ad}" — ${f.ozet}
Hedef müşteri: ${f.hedefMusteri}. Gelir modeli: ${f.gelirModeli}. Neden şimdi: ${f.nedenSimdi}. Bilinen rakipler: ${(f.bilinenRakipler || []).join(', ')}.
${ORTAK}
Görev: En az 12 arama yap. Rakipleri (isim+link+fiyat+zayıflık) kapsamlı çıkar, talebi kanıtla (arama hacmi sinyalleri, şikayetler, pazar verisi), birim ekonomiyi hesapla (fiyat, değişken maliyet, brüt marj, müşteri edinme kanalı ve tahmini maliyeti, başabaş müşteri sayısı), hukuki riskleri (KVKK, vergi, lisans, platform ToS, tüketici mevzuatı) ve ilk 30 günlük MVP/doğrulama planını yaz. Puanları 1-10 ver (10 = en iyi): talep, bosluk (rekabet boşluğu), maliyet (düşük başlangıç maliyeti=yüksek puan), hiz (ilk gelire hız), ekipUyumu (1-3 kişilik yazılım ekibine uygunluk), hukuk (düşük risk=yüksek puan), doviz (döviz gelir potansiyeli).`,
    { label: `derin:${f.ad.slice(0, 30)}`, phase: 'Derin Araştırma', schema: DERIN }),
  (d, f) => d && agent(`Sen şüpheci bir yatırımcı ve pazar doğrulayıcısısın. Görevin aşağıdaki fırsat analizini ÇÜRÜTMEYE çalışmak. Varsayımın: analist rakipleri eksik saydı, talebi abarttı, maliyeti ve süreyi küçümsedi.
${ORTAK}
Analiz (JSON): ${JSON.stringify(d).slice(0, 12000)}
Görev: En az 8 bağımsız arama yap. Kaçırılan rakipleri bul (isim+link+fiyat), yanlış/abartılı iddiaları kaynakla çürüt, doygunluğu ve puanları (aynı 1-10 ölçekte) düzelt. Karar ver: GUCLU (gir), NISLE_GIR (sadece dar niş açısıyla), ZAYIF, GIRME. Gerekçeyi 2-4 cümleyle yaz. Şüphedeysen puanı düşür.`,
    { label: `çürüt:${f.ad.slice(0, 30)}`, phase: 'Çürütme', schema: HUKUM })
    .then(v => ({ fikir: f, derin: d, hukum: v, skor: v ? skor(v.duzeltilmisPuanlar) : skor(d.puanlar), analistSkoru: skor(d.puanlar) }))
)
const tamam = sonuclar.filter(Boolean).sort((a, b) => b.skor - a.skor)
log('Sıralama: ' + tamam.map(s => `${s.fikir.ad} (${s.skor}, ${s.hukum ? s.hukum.karar : '?'})`).join(' | '))

// 4) Rapor — veriyi kesmeden sıkıştır (uzun metinleri ve dizileri sınırla, JSON'u bölme)
const sikistir = (v, d = 0) => {
  if (typeof v === 'string') return v.length > 700 ? v.slice(0, 700) + '…' : v
  if (Array.isArray(v)) return v.slice(0, 15).map(x => sikistir(x, d + 1))
  if (v && typeof v === 'object') { const o = {}; for (const k of Object.keys(v)) o[k] = sikistir(v[k], d + 1); return o }
  return v
}
const raporVerisi = tamam.map(s => sikistir({ skor: s.skor, analistSkoru: s.analistSkoru, kategori: s.fikir.kategori, derin: s.derin, hukum: s.hukum }))
const elenenVerisi = elenen.map(e => ({ ad: e.ad, kategori: e.kategori, puan: e.puan, ozet: sikistir(e.ozet) }))
phase('Rapor')
const rapor = await agent(`Sen bir strateji danışmanısın. Aşağıdaki araştırma sonuçlarından kurucular için Türkçe, net ve karar odaklı bir Markdown rapor yaz.
Tarih: ${TARIH}. Konu: ${KONU}. Kısıtlar: ${KISIT}.
Puan ağırlıkları: ${JSON.stringify(AGIRLIK)}. "skor" = çürütme sonrası düzeltilmiş ağırlıklı puan (10 üzerinden); analist ile eleştirmen arasındaki farkı göster.
Sonuçlar (JSON, ${raporVerisi.length} finalist — HEPSİNİ raporla): ${JSON.stringify(raporVerisi)}
Elenen adaylar (${elenenVerisi.length} adet — HEPSİNİ listele; not: eleme kategori çeşitliliği kuralıyla yapıldı, yüksek puanlı elenenleri "ikinci tur adayı" olarak işaretle): ${JSON.stringify(elenenVerisi)}

Rapor yapısı: 1) Yönetici özeti (en fazla 6 madde, net öneri), 2) Sıralı tablo (ad, kategori, skor, karar, doygunluk, başlangıç maliyeti, ilk gelire hafta), 3) Her finalist için bölüm: özet, talep kanıtları, rakipler tablosu (eleştirmenin bulduklarıyla birleşik), birim ekonomi, hukuki riskler, çürütülen iddialar, ilk 30 gün planı, ilk müşteri kanalı, 4) Elenen adaylar (tek satır), 5) Belirsizlikler ve doğrulanması gerekenler, 6) Kaynaklar. Uydurma ekleme; yalnızca verilen veriyi kullan.
${CIKTI ? `Raporu Write aracıyla şu dosyaya yaz (klasör yoksa oluştur): ${CIKTI}. Sonra yalnızca 10 satırlık bir özet döndür.` : 'Raporun tamamını döndür.'}`,
  { label: 'rapor', phase: 'Rapor' })

return { siralama: tamam.map(s => ({ ad: s.fikir.ad, kategori: s.fikir.kategori, skor: s.skor, analistSkoru: s.analistSkoru, karar: s.hukum && s.hukum.karar, doygunluk: s.hukum ? s.hukum.duzeltilmisDoygunluk : s.derin.doygunluk })), elenen: elenen.map(e => e.ad), rapor }
