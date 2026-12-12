const items=[
['Praktis, bukan teori kosong','Setiap produk diarahkan ke langkah nyata: contoh hitungan, script siap salin, dan checklist yang bisa langsung dipakai.'],
['Harga masuk akal untuk UMKM','Semua produk di kisaran Rp29–39 ribu dengan harga coret promo, supaya pengusaha kecil berani mulai.'],
['Jujur soal hasil','Kami tidak menjanjikan pasti kaya atau omzet instan. Yang dijual adalah sistem dan alat kerja, hasilnya tetap dari eksekusi kamu.'],
];
export default function Testimonials(){return <section id="testimoni" className="section tint"><h2>Apa Kata Mereka</h2><p className="sub">Testimoni pembeli akan ditampilkan apa adanya setelah terkumpul. Sementara itu, ini standar yang kami jaga di setiap produk.</p><div className="grid three">{items.map(([t,d])=><article key={t} className="quote"><span>★★★★★</span><h3>{t}</h3><p>{d}</p><small>Standar RoxyStore</small></article>)}</div></section>}
