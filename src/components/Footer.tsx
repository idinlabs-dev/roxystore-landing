import { ArrowUpRight, AtSign } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0D102B] text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
          <div className="md:col-span-5">
            <a
              href="#top"
              className="font-display text-2xl font-bold tracking-tight text-white"
            >
              RoxyStore
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
              Toko produk digital Indonesia untuk UMKM, seller marketplace, dan
              affiliate. Template, kalkulator margin, dokumen SOP, serta panduan
              kerja siap pakai.
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold tracking-wider text-[#F7C95C] uppercase">
              Navigasi
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <a
                  href="#katalog"
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  Katalog Produk
                </a>
              </li>
              <li>
                <a
                  href="#keunggulan"
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  Keunggulan
                </a>
              </li>
              <li>
                <a
                  href="#cara-beli"
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  Cara Beli 3 Langkah
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  Pertanyaan Umum (FAQ)
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-xs font-semibold tracking-wider text-[#F7C95C] uppercase">
              Threads Resmi
            </h2>
            <p className="mt-3 text-sm text-slate-400">
              Ikuti pembaruan katalog, catatan operasional UMKM, dan info rilis
              produk terbaru di Threads.
            </p>
            <a
              href="https://www.threads.net/@roxy.store.id"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#F5B731]/50 hover:bg-white/10 whitespace-nowrap"
            >
              <AtSign className="h-4 w-4 text-[#F7C95C]" aria-hidden="true" />
              <span>Threads @roxy.store.id</span>
              <ArrowUpRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} RoxyStore. Seluruh hak cipta dilindungi.</p>
          <p className="max-w-lg text-slate-400">
            Catatan: Seluruh produk digital bersifat alat bantu kerja dan
            referensi operasional bisnis; hasil akhir bergantung pada eksekusi
            masing-masing usaha.
          </p>
        </div>
      </div>
    </footer>
  );
}
