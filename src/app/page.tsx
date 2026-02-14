export default function Home() {
  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "var(--font-inter), sans-serif" }}>
      {/* ===== NAVBAR ===== */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <a
              href="#beranda"
              className="text-lg sm:text-xl font-bold tracking-tight"
              style={{ fontFamily: "var(--font-playfair), serif", color: "#1e3a5f" }}
            >
              SK Samaria
            </a>
            <div className="hidden md:flex items-center gap-8">
              {[
                { href: "#beranda", label: "Beranda" },
                { href: "#visi-misi", label: "Visi & Misi" },
                { href: "#sejarah", label: "Sejarah" },
                { href: "#kontak", label: "Kontak" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-slate-600 hover:text-[#1e3a5f] transition-colors duration-200"
                >
                  {link.label}
                </a>
              ))}
            </div>
            {/* Mobile: simple text links */}
            <div className="md:hidden flex items-center gap-4">
              <a href="#visi-misi" className="text-xs font-medium text-slate-600">
                Visi
              </a>
              <a href="#sejarah" className="text-xs font-medium text-slate-600">
                Sejarah
              </a>
              <a href="#kontak" className="text-xs font-medium text-slate-600">
                Kontak
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* ===== HERO SECTION ===== */}
      <section
        id="beranda"
        className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
        style={{
          background: "linear-gradient(135deg, #0f2744 0%, #1e3a5f 40%, #2a5a8a 70%, #1e3a5f 100%)",
        }}
      >
        {/* Decorative circles */}
        <div
          className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full opacity-10"
          style={{ background: "radial-gradient(circle, #d4a843 0%, transparent 70%)" }}
        />
        <div
          className="absolute bottom-[-15%] left-[-10%] w-[600px] h-[600px] rounded-full opacity-8"
          style={{ background: "radial-gradient(circle, #d4a843 0%, transparent 70%)" }}
        />

        <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
          {/* Anniversary badge */}
          <div className="inline-block mb-6">
            <span
              className="inline-block px-5 py-2 rounded-full text-sm font-semibold tracking-wider uppercase border"
              style={{
                color: "#d4a843",
                borderColor: "rgba(212, 168, 67, 0.4)",
                backgroundColor: "rgba(212, 168, 67, 0.1)",
              }}
            >
              55 Tahun Melayani &bull; 1971 – 2026
            </span>
          </div>

          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            Sekolah Kristen
            <br />
            <span style={{ color: "#d4a843" }}>Samaria</span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed mb-10">
            Terwujudnya generasi pemimpin yang mampu mengimplementasikan kasih
            kepada sesama ciptaan Tuhan.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#visi-misi"
              className="inline-block px-8 py-3.5 rounded-lg text-sm font-semibold tracking-wide text-white transition-all duration-300 hover:opacity-90 hover:translate-y-[-2px] shadow-lg"
              style={{ backgroundColor: "#d4a843" }}
            >
              Visi &amp; Misi Kami
            </a>
            <a
              href="#sejarah"
              className="inline-block px-8 py-3.5 rounded-lg text-sm font-semibold tracking-wide text-white border border-white/30 hover:bg-white/10 transition-all duration-300"
            >
              Jelajahi Sejarah
            </a>
          </div>
        </div>

        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path
              d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
              fill="white"
            />
          </svg>
        </div>
      </section>

      {/* ===== VISI & MISI SECTION ===== */}
      <section id="visi-misi" className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section header */}
          <div className="text-center mb-16">
            <p
              className="text-sm font-semibold tracking-widest uppercase mb-3"
              style={{ color: "#d4a843" }}
            >
              Landasan Kami
            </p>
            <h2
              className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4"
              style={{ fontFamily: "var(--font-playfair), serif", color: "#1e3a5f" }}
            >
              Visi &amp; Misi
            </h2>
            <div className="w-20 h-1 mx-auto rounded-full" style={{ backgroundColor: "#d4a843" }} />
          </div>

          {/* Visi */}
          <div className="max-w-3xl mx-auto mb-16">
            <div
              className="relative rounded-2xl p-8 sm:p-10 text-center shadow-lg"
              style={{
                background: "linear-gradient(135deg, #0f2744 0%, #1e3a5f 100%)",
              }}
            >
              <p
                className="text-xs font-bold tracking-widest uppercase mb-4"
                style={{ color: "#d4a843" }}
              >
                Visi
              </p>
              <p
                className="text-xl sm:text-2xl md:text-3xl font-medium text-white leading-relaxed"
                style={{ fontFamily: "var(--font-playfair), serif" }}
              >
                &ldquo;Terwujudnya generasi pemimpin yang mampu mengimplementasikan
                kasih kepada sesama ciptaan Tuhan.&rdquo;
              </p>
            </div>
          </div>

          {/* Misi */}
          <div className="max-w-5xl mx-auto">
            <p
              className="text-center text-xs font-bold tracking-widest uppercase mb-10"
              style={{ color: "#d4a843" }}
            >
              Misi
            </p>
            <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
              {[
                {
                  number: "01",
                  title: "Penghormatan Bangsa",
                  description:
                    "Pendidikan yang mengajarkan penghormatan kepada bangsa dan negara.",
                },
                {
                  number: "02",
                  title: "Menerima Keberagaman",
                  description:
                    "Pendidikan yang mengajarkan kesadaran untuk menerima perbedaan atau keberagaman.",
                },
                {
                  number: "03",
                  title: "Menggali Potensi Diri",
                  description:
                    "Pendidikan yang menggali potensi atau kekuatan diri untuk membantu orang lain atau masyarakat.",
                },
              ].map((misi) => (
                <div
                  key={misi.number}
                  className="group relative bg-slate-50 rounded-xl p-6 sm:p-8 border border-slate-100 hover:border-[#d4a843]/30 hover:shadow-xl transition-all duration-300 hover:translate-y-[-4px]"
                >
                  <span
                    className="text-5xl font-black opacity-10 absolute top-4 right-6"
                    style={{ fontFamily: "var(--font-playfair), serif", color: "#1e3a5f" }}
                  >
                    {misi.number}
                  </span>
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center text-white text-sm font-bold mb-5"
                    style={{ backgroundColor: "#1e3a5f" }}
                  >
                    {misi.number}
                  </div>
                  <h3
                    className="text-lg font-bold mb-3"
                    style={{ fontFamily: "var(--font-playfair), serif", color: "#1e3a5f" }}
                  >
                    {misi.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed text-sm">
                    {misi.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== SEJARAH SECTION ===== */}
      <section id="sejarah" className="py-20 sm:py-28 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section header */}
          <div className="text-center mb-16">
            <p
              className="text-sm font-semibold tracking-widest uppercase mb-3"
              style={{ color: "#d4a843" }}
            >
              Perjalanan Kami
            </p>
            <h2
              className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4"
              style={{ fontFamily: "var(--font-playfair), serif", color: "#1e3a5f" }}
            >
              Sejarah Sekolah
            </h2>
            <div className="w-20 h-1 mx-auto rounded-full" style={{ backgroundColor: "#d4a843" }} />
            <p className="mt-6 text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Dari sebuah TK kecil yang meminjam rumah warga di Tomang pada tahun 1971,
              hingga menjadi Sekolah Kristen Samaria yang telah melayani selama 55 tahun.
            </p>
          </div>

          {/* Timeline */}
          <div className="max-w-4xl mx-auto">
            {/* Timeline line (desktop) */}
            <div className="relative">
              {/* Vertical line */}
              <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-slate-200 -translate-x-1/2" />

              {/* Timeline items */}
              {[
                {
                  year: "1971",
                  title: "Awal Pendirian: TK PUKO",
                  content:
                    "Sekolah ini pertama kali berdiri dengan nama yang mengikuti nama gereja induknya, yaitu Gereja PUKO (Persekutuan Umat Kristen Oikumene) di wilayah Tomang. Pada tahun pertama berdirinya, institusi ini hanya memiliki jenjang Taman Kanak-kanak (TK). Kondisi fasilitas pada masa itu masih sangat terbatas: kegiatan belajar mengajar bertempat dengan meminjam rumah warga di Tomang, dan gedung gereja yang digunakan pun masih berlantaikan tanah.",
                  side: "left" as const,
                },
                {
                  year: "1972",
                  title: "Perkembangan Menjadi Sekolah Dasar",
                  content:
                    "Pada tahun 1972, sekolah mulai membuka jenjang Sekolah Dasar (SD). Operasional sekolah dilakukan di gedung Gereja PUKO dengan pembagian waktu penggunaan gedung yang spesifik: Senin sampai Sabtu digunakan sepenuhnya untuk kegiatan sekolah, sedangkan Minggu digunakan untuk ibadah gereja. Kegiatan rutin seperti upacara bendera setiap hari Senin dilakukan di jalan raya, yang saat itu dikenal dengan nama Jalan Siaga Raya.",
                  side: "right" as const,
                },
                {
                  year: "1977–1979",
                  title: "Milestone dan Masa Transisi",
                  content:
                    "Tahun 1977 menjadi catatan sejarah penting karena sekolah berhasil meluluskan angkatan pertama untuk siswa SD kelas 6. Pada tahun 1978, terjadi perubahan kebijakan pemerintah mengenai tahun ajaran yang sebelumnya Januari–Desember menjadi Juni–Juli, sehingga siswa pada periode tersebut harus bersekolah selama 1,5 tahun (Januari 1978 hingga Juni 1979). Di tahun yang sama, pengurus gereja melakukan pembangunan gedung gereja. Karena gedung lama tidak dapat digunakan untuk kegiatan belajar, sekolah meminjam gedung SDN di Jalan Rawa Kepa sebagai tempat pembelajaran sementara.",
                  side: "left" as const,
                },
                {
                  year: "2026",
                  title: "Sekolah Kristen Samaria Hari Ini",
                  content:
                    "Meski pada awalnya dikenal sebagai Sekolah PUKO sesuai nama gerejanya, sekolah ini kemudian berkembang menjadi Sekolah Kristen Samaria. Saat ini, sekolah tersebut merayakan perjalanannya yang ke-55 tahun (1971–2026), menunjukkan dedikasi panjang dalam dunia pendidikan di wilayah Tomang, Jakarta.",
                  side: "right" as const,
                },
              ].map((item, index) => (
                <div key={index} className="relative mb-12 last:mb-0">
                  {/* Desktop layout */}
                  <div className="hidden md:grid md:grid-cols-2 md:gap-12 items-start">
                    {item.side === "left" ? (
                      <>
                        {/* Content on left */}
                        <div className="text-right pr-8">
                          <div
                            className="inline-block px-4 py-1.5 rounded-full text-sm font-bold mb-3"
                            style={{
                              backgroundColor: "rgba(212, 168, 67, 0.15)",
                              color: "#b8922e",
                            }}
                          >
                            {item.year}
                          </div>
                          <h3
                            className="text-xl font-bold mb-3"
                            style={{
                              fontFamily: "var(--font-playfair), serif",
                              color: "#1e3a5f",
                            }}
                          >
                            {item.title}
                          </h3>
                          <p className="text-slate-600 leading-relaxed text-sm">
                            {item.content}
                          </p>
                        </div>
                        {/* Empty right */}
                        <div />
                      </>
                    ) : (
                      <>
                        {/* Empty left */}
                        <div />
                        {/* Content on right */}
                        <div className="pl-8">
                          <div
                            className="inline-block px-4 py-1.5 rounded-full text-sm font-bold mb-3"
                            style={{
                              backgroundColor: "rgba(212, 168, 67, 0.15)",
                              color: "#b8922e",
                            }}
                          >
                            {item.year}
                          </div>
                          <h3
                            className="text-xl font-bold mb-3"
                            style={{
                              fontFamily: "var(--font-playfair), serif",
                              color: "#1e3a5f",
                            }}
                          >
                            {item.title}
                          </h3>
                          <p className="text-slate-600 leading-relaxed text-sm">
                            {item.content}
                          </p>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Timeline dot (desktop) */}
                  <div className="hidden md:block absolute left-1/2 top-2 -translate-x-1/2 z-10">
                    <div
                      className="w-4 h-4 rounded-full border-4 border-white shadow-md"
                      style={{ backgroundColor: "#d4a843" }}
                    />
                  </div>

                  {/* Mobile layout */}
                  <div className="md:hidden">
                    <div className="border-l-4 pl-6 pb-2" style={{ borderColor: "#d4a843" }}>
                      <div
                        className="inline-block px-4 py-1.5 rounded-full text-sm font-bold mb-3"
                        style={{
                          backgroundColor: "rgba(212, 168, 67, 0.15)",
                          color: "#b8922e",
                        }}
                      >
                        {item.year}
                      </div>
                      <h3
                        className="text-lg font-bold mb-2"
                        style={{
                          fontFamily: "var(--font-playfair), serif",
                          color: "#1e3a5f",
                        }}
                      >
                        {item.title}
                      </h3>
                      <p className="text-slate-600 leading-relaxed text-sm">
                        {item.content}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA / QUOTE SECTION ===== */}
      <section
        className="py-20 sm:py-24 text-center"
        style={{
          background: "linear-gradient(135deg, #0f2744 0%, #1e3a5f 100%)",
        }}
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <p
            className="text-2xl sm:text-3xl md:text-4xl font-medium text-white leading-relaxed"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            &ldquo;55 tahun mengabdi dalam pendidikan, membentuk generasi pemimpin
            yang penuh kasih.&rdquo;
          </p>
          <div className="mt-8 w-16 h-0.5 mx-auto" style={{ backgroundColor: "#d4a843" }} />
          <p className="mt-6 text-slate-400 text-sm tracking-wide uppercase">
            Sekolah Kristen Samaria &bull; Tomang, Jakarta
          </p>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer id="kontak" className="bg-[#0a1929] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-10 lg:gap-16">
            {/* School info */}
            <div>
              <h3
                className="text-2xl font-bold mb-4"
                style={{ fontFamily: "var(--font-playfair), serif" }}
              >
                Sekolah Kristen{" "}
                <span style={{ color: "#d4a843" }}>Samaria</span>
              </h3>
              <p className="text-slate-400 leading-relaxed text-sm">
                Terwujudnya generasi pemimpin yang mampu mengimplementasikan kasih
                kepada sesama ciptaan Tuhan. Melayani pendidikan di Tomang, Jakarta
                sejak 1971.
              </p>
            </div>

            {/* Quick links */}
            <div>
              <h4 className="text-sm font-semibold tracking-widest uppercase mb-4" style={{ color: "#d4a843" }}>
                Navigasi
              </h4>
              <ul className="space-y-3">
                {[
                  { href: "#beranda", label: "Beranda" },
                  { href: "#visi-misi", label: "Visi & Misi" },
                  { href: "#sejarah", label: "Sejarah" },
                ].map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-slate-400 hover:text-white transition-colors duration-200 text-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-sm font-semibold tracking-widest uppercase mb-4" style={{ color: "#d4a843" }}>
                Kontak
              </h4>
              <div className="space-y-3 text-slate-400 text-sm">
                <p>Tomang, Jakarta Barat</p>
                <p>Indonesia</p>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-slate-500 text-xs">
              &copy; 2026 Sekolah Kristen Samaria. Hak cipta dilindungi.
            </p>
            <p className="text-slate-600 text-xs">
              55 Tahun Melayani Pendidikan &bull; 1971 – 2026
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
