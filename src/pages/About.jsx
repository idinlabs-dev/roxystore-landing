export default function About() {
  return (
    <section className="page-section about-page">
      <a className="back-link" href="#beranda">← Kembali</a>
      <span className="eyebrow">CERITA DI BALIK TOKO</span>
      <h1>Tentang Kami</h1>
      <div className="about-copy">
        <p>Selamat datang di <strong>RoxyStore</strong> — tempat di mana file digital lebih berharga daripada mantan. Di sini kamu bisa menemukan e-book, template, kalkulator, dan panduan praktis yang memang dibuat untuk dipakai kerja, bukan cuma disimpan sampai lupa password folder-nya.</p>
        <p>Kami percaya hidup sudah cukup berat, jadi urusan jualan jangan ditambah ribet. Makanya produk RoxyStore disusun dengan contoh, hitungan, script, dan checklist yang bisa langsung dipraktikkan oleh seller, UMKM, affiliate, dan pebisnis online maupun offline.</p>
        <p>Mau mulai dapat pembeli pertama, merapikan pembukuan, menghitung margin biar tidak boncos, bikin konten lebih konsisten, atau menyiapkan katalog untuk perusahaan? RoxyStore siap menemani perjalanan digitalmu — tanpa janji kaya mendadak, tanpa teori yang cuma enak dibaca tapi susah dijalankan.</p>
        <p>Semua produk di sini dibuat untuk membantu pekerjaanmu jadi lebih ringan. Kalau berhasil, kami ikut senang. Kalau masih bingung, baca pelan-pelan, praktikkan satu langkah dulu. Siapa tahu efeknya dobel: jualan lebih rapi, kepala juga lebih adem.</p>
        <p>Terima kasih sudah mampir. Kalau kamu puas, ceritakan ke teman sesama pejuang jualan. Kalau ada masukan, sampaikan juga — toko kecil ini tumbuh dari masukan pembeli, bukan dari sok tahu.</p>
        <p className="developer-note">Website ini dikembangkan oleh <strong>Idin Iskandar</strong> — developer rumahan yang skill-nya lebih tajam dari cutter isi ulang, dan percaya produk digital yang bagus harus memudahkan orang bekerja.</p>
      </div>

      <div className="about-values">
        <article><span>01</span><h2>Praktis, bukan pajangan</h2><p>Isi diarahkan ke langkah nyata: contoh, angka, script, dan checklist siap pakai.</p></article>
        <article><span>02</span><h2>Harga masuk akal</h2><p>Produk promo Rp29–39 ribu supaya pengusaha kecil berani mulai tanpa mikir tujuh hari.</p></article>
        <article><span>03</span><h2>Jujur soal hasil</h2><p>Kami menjual sistem dan alat kerja. Hasil tetap datang dari eksekusi dan konsistensimu.</p></article>
      </div>

      <div className="location-card">
        <div>
          <span className="eyebrow">LOKASI & LAYANAN</span>
          <h2>Online untuk seluruh Indonesia</h2>
          <p>RoxyStore melayani pembeli secara online dari Indonesia. Pilih produk di katalog, checkout lewat Lynk.id, dan file digital langsung dikirim setelah pembayaran berhasil — tanpa perlu datang ke mana-mana.</p>
        </div>
        <div className="location-actions">
          <a className="btn-buy" href="#/produk">Lihat Semua Produk</a>
          <a className="btn-outline" href="#kontak">Hubungi Kami</a>
        </div>
      </div>
    </section>
  );
}
