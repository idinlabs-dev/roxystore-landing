const STEPS = [
  {
    step: '01',
    title: 'Pilih Produk di Katalog',
    description:
      'Tentukan template, kalkulator, dokumen SOP, atau e-book yang sesuai dengan kebutuhan toko Anda lalu klik tombol "Beli di Lynk".',
  },
  {
    step: '02',
    title: 'Selesaikan Pembayaran di Lynk.id',
    description:
      'Anda diarahkan ke halaman checkout resmi Lynk.id. Masukkan email aktif dan bayar via QRIS, transfer bank, atau e-wallet pilihan Anda.',
  },
  {
    step: '03',
    title: 'Akses & Unduh File Otomatis',
    description:
      'Setelah pembayaran terkonfirmasi, tautan file langsung muncul di halaman konfirmasi sekaligus dikirim otomatis ke email Anda.',
  },
] as const;

export function HowToBuySection() {
  return (
    <section
      id="cara-beli"
      className="border-t border-slate-200/80 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#FF5A4E] uppercase">
            Cara Beli 3 Langkah
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#11132A] sm:text-4xl [text-wrap:balance]">
            Checkout Praktis dan Akses Instan via Lynk.id
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Tidak perlu kirim bukti transfer manual. Proses pembelian hingga
            pengiriman tautan produk berjalan otomatis.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {STEPS.map((item) => (
            <div
              key={item.step}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F9FAFD] p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-2xl font-bold text-[#FF5A4E] tabular-nums">
                    {item.step}
                  </span>
                  <span className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                    Langkah {Number(item.step)}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-[#11132A]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
