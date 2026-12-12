import { ArrowDownRight, ArrowRight, Layers, ShieldCheck } from 'lucide-react';

const HERO_STATS = [
  {
    value: '10',
    label: 'Produk Digital Terkurasi',
    note: 'Sheets, Notion, SOP & E-Book',
  },
  {
    value: 'Rp29rb',
    label: 'Harga Promo Mulai Dari',
    note: 'Hemat hingga 71% dari normal',
  },
  {
    value: '1x Bayar',
    label: 'Tanpa Biaya Langganan',
    note: 'Akses penuh selamanya',
  },
  {
    value: 'Instan',
    label: 'Checkout via Lynk.id',
    note: 'Tautan file langsung terkirim',
  },
] as const;

const PILLARS = [
  {
    title: 'Konten & Affiliate',
    count: '2 Produk',
    summary: '320+ bank hook, kalender 90 hari, hingga panduan skala komisi.',
    accent: 'text-[#FF7A70]',
  },
  {
    title: 'Keuangan & HPP',
    count: '3 Produk',
    summary: 'Pembukuan Sheets, kalkulator anti-boncos, dan pricelist B2B.',
    accent: 'text-[#F7C95C]',
  },
  {
    title: 'Strategi Seller',
    count: '2 Produk',
    summary: 'Bedah omset turun 7 hari dan playbook traffic hingga repeat order.',
    accent: 'text-[#FF7A70]',
  },
  {
    title: 'Operasional & SOP',
    count: '3 Produk',
    summary: 'Dokumen HR 6 divisi, dashboard Notion, dan toolkit ekspansi.',
    accent: 'text-[#F7C95C]',
  },
] as const;

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#0D102B] text-white"
    >
      <div
        aria-hidden="true"
        className="hero-grid-pattern pointer-events-none absolute inset-0 opacity-80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[420px] w-[420px] rounded-full bg-[#FF5A4E]/18 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[320px] w-[360px] rounded-full bg-[#F5B731]/12 blur-[110px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 pt-12 pb-12 sm:px-6 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-7">
            <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-md border border-[#F5B731]/35 bg-[#F5B731]/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-[#F7C95C]">
              <Layers className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Katalog Perangkat Bisnis UMKM, Seller &amp; Affiliate</span>
            </div>

            <h1 className="font-display text-[clamp(2.25rem,4.5vw,3.9rem)] font-extrabold leading-[1.08] tracking-[-0.025em] text-white [text-wrap:balance]">
              Rapikan Operasional dan{' '}
              <span className="text-[#FF6D62]">Hitung Margin</span> Bisnis Anda
              Tanpa Tebak-Tebakan.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              RoxyStore menyediakan 10 template siap pakai, kalkulator HPP
              marketplace, dokumen SOP HR, dan panduan taktis untuk UMKM,
              seller, serta affiliate Indonesia. Langsung pakai, tanpa janji
              instan.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#katalog"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#FF5A4E] px-6 py-3 text-sm font-semibold text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#e94b40] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B731]"
              >
                <span>Jelajahi 10 Produk</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#cara-beli"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-5 py-3 text-sm font-medium text-slate-100 transition-colors duration-150 hover:border-white/35 hover:bg-white/10 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B731]"
              >
                <span>Cara Beli di Lynk.id</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="flex flex-col lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-xl border border-white/12 bg-[#141942]/90 p-6 shadow-2xl shadow-black/25">
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-[#F7C95C] uppercase">
                      Ringkasan Katalog
                    </p>
                    <h2 className="mt-1 font-display text-lg font-bold text-white">
                      4 Pilar Kebutuhan Bisnis
                    </h2>
                  </div>
                  <ShieldCheck
                    className="h-5 w-5 text-[#FF6D62]"
                    aria-hidden="true"
                  />
                </div>

                <div className="mt-4 divide-y divide-white/10">
                  {PILLARS.map((pillar) => (
                    <div key={pillar.title} className="py-3.5 first:pt-1 last:pb-1">
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="text-sm font-semibold text-white">
                          {pillar.title}
                        </h3>
                        <span
                          className={`font-mono text-xs font-semibold tabular-nums ${pillar.accent}`}
                        >
                          {pillar.count}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300">
                        {pillar.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-slate-300">
                <span>Pembayaran resmi terverifikasi</span>
                <span className="font-mono font-semibold text-[#F7C95C]">
                  Lynk.id
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/12 bg-white/10 lg:grid-cols-4">
          {HERO_STATS.map((stat) => (
            <div
              key={stat.label}
              className="bg-[#111538] px-5 py-4 sm:px-6 sm:py-5"
            >
              <div className="font-display text-2xl font-extrabold tracking-tight text-white tabular-nums sm:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1 text-xs font-semibold text-[#F7C95C] sm:text-sm">
                {stat.label}
              </div>
              <div className="mt-0.5 text-xs text-slate-400">{stat.note}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
