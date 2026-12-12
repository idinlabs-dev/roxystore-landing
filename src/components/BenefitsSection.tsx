const BENEFITS = [
  {
    number: '01',
    title: 'Hitungan Margin & HPP Tanpa Tebak-Tebakan',
    description:
      'Banyak seller merasa laris tapi kas menipis karena potongan admin, voucher, ongkir, retur, dan iklan belum terhitung rapi. Kalkulator dan sheet kami membantu memetakan harga jual aman sebelum produk dirilis.',
    highlight: 'Akurasi Angka Harian',
    spanClass: 'md:col-span-2',
    surfaceClass: 'bg-white border-slate-200/90',
    accentText: 'text-[#FF5A4E]',
  },
  {
    number: '02',
    title: 'Dokumen & Sistem Tinggal Duplikat',
    description:
      'Dari SOP 6 divisi, kontrak PKWT/PKWTT, hingga workspace Notion—tinggal salin dan sesuaikan nama usaha Anda tanpa menyusun dari halaman kosong.',
    highlight: 'Hemat Jam Kerja Tim',
    spanClass: 'md:col-span-1',
    surfaceClass: 'bg-[#12163B] text-white border-[#1D2359]',
    accentText: 'text-[#F7C95C]',
  },
  {
    number: '03',
    title: 'Sekali Bayar, Akses Fleksibel',
    description:
      'Tidak ada biaya langganan bulanan. Seluruh file dapat dibuka lewat laptop maupun HP dan dipakai berulang sesuai kebutuhan tim.',
    highlight: 'Tanpa Biaya Rutin',
    spanClass: 'md:col-span-1',
    surfaceClass: 'bg-white border-slate-200/90',
    accentText: 'text-[#1D2359]',
  },
  {
    number: '04',
    title: 'Berbasis Alat Kerja Nyata, Bukan Janji Instan',
    description:
      'RoxyStore tidak menjual mimpi cepat kaya. Setiap e-book, script B2B, bank hook, dan tracker dirancang sebagai alat kerja praktis agar eksekusi bisnis Anda lebih terarah dan terukur.',
    highlight: 'Praktis & Realistis',
    spanClass: 'md:col-span-2',
    surfaceClass: 'bg-[#EEF0FA] border-[#DCE0F4]',
    accentText: 'text-[#FF5A4E]',
  },
] as const;

export function BenefitsSection() {
  return (
    <section id="keunggulan" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#FF5A4E] uppercase">
              Mengapa RoxyStore
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#11132A] sm:text-4xl [text-wrap:balance]">
              Dirancang untuk Pekerjaan Operasional Harian, Bukan Sekadar Teori
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600">
            Format file ringkas yang langsung terpakai untuk pemilik UMKM,
            admin toko marketplace, tim HR, dan kreator affiliate.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {BENEFITS.map((item) => {
            const isDark = item.surfaceClass.includes('text-white');
            return (
              <article
                key={item.number}
                className={`flex flex-col justify-between rounded-xl border p-6 sm:p-7 ${item.spanClass} ${item.surfaceClass}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`font-mono text-xs font-semibold tracking-wider ${item.accentText}`}
                    >
                      {item.number} · {item.highlight}
                    </span>
                  </div>
                  <h3
                    className={`mt-4 font-display text-xl font-bold tracking-tight ${
                      isDark ? 'text-white' : 'text-[#11132A]'
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      isDark ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
