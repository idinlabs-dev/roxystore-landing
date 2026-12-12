export type ProductCategory =
  | 'Konten & Affiliate'
  | 'Keuangan & HPP'
  | 'Strategi Seller'
  | 'Operasional & SOP';

export type ProductVisualTheme =
  | 'indigo-coral'
  | 'indigo-gold'
  | 'slate-coral'
  | 'navy-amber';

export interface Product {
  id: string;
  code: string;
  category: ProductCategory;
  formatLabel: string;
  title: string;
  detail: string;
  originalPrice: number;
  promoPrice: number;
  originalPriceText: string;
  promoPriceText: string;
  lynkUrl: string;
  visualTheme: ProductVisualTheme;
  iconKey:
    | 'calendar'
    | 'spreadsheet'
    | 'trending'
    | 'filetext'
    | 'layout'
    | 'compass'
    | 'gift'
    | 'sparkles'
    | 'store'
    | 'calculator';
}

export const CATEGORIES: readonly ('Semua' | ProductCategory)[] = [
  'Semua',
  'Konten & Affiliate',
  'Keuangan & HPP',
  'Strategi Seller',
  'Operasional & SOP',
] as const;

export const PRODUCTS: readonly Product[] = [
  {
    id: 'bank-hook-kalender-90-hari',
    code: '01',
    category: 'Konten & Affiliate',
    formatLabel: 'Template & Script',
    title: '320+ Bank Hook + Kalender Konten 90 Hari',
    detail:
      'Hook per niche, kalender 90 hari, script closing WA, contoh postingan, bonus CTA.',
    originalPrice: 99000,
    promoPrice: 29000,
    originalPriceText: 'Rp99.000',
    promoPriceText: 'Rp29.000',
    lynkUrl: 'https://lynk.id/idincode/6qzdwdp6wzwm',
    visualTheme: 'indigo-coral',
    iconKey: 'calendar',
  },
  {
    id: 'template-pembukuan-hpp-umkm',
    code: '02',
    category: 'Keuangan & HPP',
    formatLabel: 'Google Sheets',
    title: 'Template Pembukuan & HPP UMKM Sheets',
    detail:
      'Kas harian, stok, kalkulator HPP, laba-rugi, rekap bulanan siap pakai.',
    originalPrice: 119000,
    promoPrice: 39000,
    originalPriceText: 'Rp119.000',
    promoPriceText: 'Rp39.000',
    lynkUrl: 'https://lynk.id/idincode/678em732vxg2',
    visualTheme: 'indigo-gold',
    iconKey: 'spreadsheet',
  },
  {
    id: 'anti-rugi-seller-7-hari',
    code: '03',
    category: 'Strategi Seller',
    formatLabel: 'Audit Toolkit',
    title: 'Anti-Rugi Seller — Bedah Omset Turun 7 Hari',
    detail:
      'Audit toko, diagnosis bocor omset, kalkulator margin, tracker SKU, rencana 30 hari.',
    originalPrice: 79000,
    promoPrice: 30000,
    originalPriceText: 'Rp79.000',
    promoPriceText: 'Rp30.000',
    lynkUrl: 'https://lynk.id/idincode/r2jlg41n5ld6',
    visualTheme: 'slate-coral',
    iconKey: 'trending',
  },
  {
    id: 'paket-dokumen-sop-legal-hr',
    code: '04',
    category: 'Operasional & SOP',
    formatLabel: 'Dokumen Siap Edit',
    title: 'Paket Dokumen SOP & Legal HR Siap Edit',
    detail:
      'SOP 6 divisi, kontrak PKWT/PKWTT, KPI, SP, BAST, onboarding, cuti/izin.',
    originalPrice: 99000,
    promoPrice: 39000,
    originalPriceText: 'Rp99.000',
    promoPriceText: 'Rp39.000',
    lynkUrl: 'https://lynk.id/idincode/79ow17802m44',
    visualTheme: 'navy-amber',
    iconKey: 'filetext',
  },
  {
    id: 'sistem-manajemen-bisnis-notion',
    code: '05',
    category: 'Operasional & SOP',
    formatLabel: 'Template Notion',
    title: 'Sistem Manajemen Bisnis Notion',
    detail:
      'Dashboard target tim, CRM pipeline, arus kas bulanan satu layar.',
    originalPrice: 99000,
    promoPrice: 39000,
    originalPriceText: 'Rp99.000',
    promoPriceText: 'Rp39.000',
    lynkUrl: 'https://lynk.id/idincode/36lmnk1je88w',
    visualTheme: 'indigo-coral',
    iconKey: 'layout',
  },
  {
    id: 'toolkit-strategi-ekspansi-umkm',
    code: '06',
    category: 'Operasional & SOP',
    formatLabel: 'Toolkit Ekspansi',
    title: 'Toolkit Strategi & Ekspansi UMKM',
    detail:
      'Komisi sales, hiring, onboarding 30-60-90, audit operasional, siap ekspansi.',
    originalPrice: 99000,
    promoPrice: 39000,
    originalPriceText: 'Rp99.000',
    promoPriceText: 'Rp39.000',
    lynkUrl: 'https://lynk.id/idincode/q14oqvoj91oj',
    visualTheme: 'indigo-gold',
    iconKey: 'compass',
  },
  {
    id: 'template-katalog-pricelist-hampers',
    code: '07',
    category: 'Keuangan & HPP',
    formatLabel: 'Kit B2B & Quotation',
    title: 'Template Katalog & Pricelist Hampers Corporate',
    detail:
      'Katalog perusahaan, pricelist bulk, rumus harga, 30 script B2B, quotation, invoice, PO, QC.',
    originalPrice: 99000,
    promoPrice: 39000,
    originalPriceText: 'Rp99.000',
    promoPriceText: 'Rp39.000',
    lynkUrl: 'https://lynk.id/idincode/263q99m3l7k2',
    visualTheme: 'navy-amber',
    iconKey: 'gift',
  },
  {
    id: 'affiliate-naik-kelas',
    code: '08',
    category: 'Konten & Affiliate',
    formatLabel: 'E-Book 40 Halaman',
    title: 'Affiliate Naik Kelas',
    detail:
      'E-book 40 halaman: niche, produk, konten, hook, sample brand, tracker, skala komisi.',
    originalPrice: 99000,
    promoPrice: 35000,
    originalPriceText: 'Rp99.000',
    promoPriceText: 'Rp35.000',
    lynkUrl: 'https://lynk.id/idincode/gj9288886ypv',
    visualTheme: 'slate-coral',
    iconKey: 'sparkles',
  },
  {
    id: 'seller-naik-omzet',
    code: '09',
    category: 'Strategi Seller',
    formatLabel: 'E-Book 45 Halaman',
    title: 'Seller Naik Omzet',
    detail:
      'E-book 45 halaman: pembeli pertama, traffic, closing, repeat order, iklan, skala puluhan juta.',
    originalPrice: 99000,
    promoPrice: 39000,
    originalPriceText: 'Rp99.000',
    promoPriceText: 'Rp39.000',
    lynkUrl: 'https://lynk.id/idincode/420588zzol02',
    visualTheme: 'indigo-coral',
    iconKey: 'store',
  },
  {
    id: 'kalkulator-anti-boncos-marketplace',
    code: '10',
    category: 'Keuangan & HPP',
    formatLabel: 'Kalkulator + Panduan',
    title: 'Kalkulator Anti-Boncos Marketplace',
    detail:
      'Kalkulator offline + panduan 25 halaman: HPP, admin, voucher, ongkir, iklan, retur, margin, harga aman.',
    originalPrice: 79000,
    promoPrice: 29000,
    originalPriceText: 'Rp79.000',
    promoPriceText: 'Rp29.000',
    lynkUrl: 'https://lynk.id/idincode/24xej7m5epkl',
    visualTheme: 'indigo-gold',
    iconKey: 'calculator',
  },
] as const;

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'format-file',
    question: 'Format file produknya apa saja dan bisa dibuka di HP?',
    answer:
      'Setiap produk hadir dalam format siap pakai sesuai kebutuhannya—seperti Google Sheets, Notion, dokumen Word/Docs, kalkulator offline HTML, dan e-book PDF. Semua file dapat diakses lewat laptop maupun smartphone.',
  },
  {
    id: 'akses-setelah-bayar',
    question: 'Bagaimana cara menerima file setelah pembayaran di Lynk.id?',
    answer:
      'Setelah transaksi selesai di halaman Lynk.id, tautan akses dan unduhan dikirim otomatis ke email serta langsung muncul pada halaman konfirmasi pesanan Anda tanpa menunggu konfirmasi manual.',
  },
  {
    id: 'sekali-bayar',
    question: 'Apakah harga ini sekali bayar atau berlangganan bulanan?',
    answer:
      'Seluruh produk di RoxyStore menggunakan sistem sekali bayar. Anda cukup membeli satu kali untuk mendapatkan akses penuh tanpa biaya langganan bulanan atau perpanjangan.',
  },
  {
    id: 'bisa-diedit',
    question: 'Apakah template SOP, Sheets, dan Notion bisa disesuaikan dengan bisnis saya?',
    answer:
      'Bisa. Seluruh template dirancang terbuka agar Anda bebas mengganti nama toko, struktur divisi, rumus komponen biaya, hingga skema komisi sesuai skala usaha masing-masing.',
  },
  {
    id: 'ekspektasi-hasil',
    question: 'Apakah membeli produk ini menjamin omzet langsung naik?',
    answer:
      'Tidak ada janji hasil instan. RoxyStore menyediakan alat bantu hitung, sistem kerja, dan kerangka eksekusi yang rapi supaya keputusan bisnis Anda lebih terukur—hasil akhirnya tetap bergantung pada eksekusi, produk, dan konsistensi Anda.',
  },
];

export const MARQUEE_CATEGORIES: readonly string[] = [
  'Bank Hook & Kalender Konten',
  'Pembukuan & Kalkulator HPP',
  'Audit Omset Seller Marketplace',
  'SOP 6 Divisi & Kontrak HR',
  'Sistem Manajemen Bisnis Notion',
  'Toolkit Ekspansi UMKM',
  'Pricelist & Script Hampers B2B',
  'Panduan Praktis Affiliate',
  'Strategi Operasional Seller',
  'Kalkulator Margin Anti-Boncos',
];
