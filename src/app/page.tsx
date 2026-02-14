import React from "react";

/* ───────── SVG Icon Components ───────── */

function CrossIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M12 2v20M2 12h20" />
    </svg>
  );
}

function BookIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  );
}

function HeartIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}

function UsersIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function FlagIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
      <line x1="4" y1="22" x2="4" y2="15" />
    </svg>
  );
}

function GlobeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}

function StarIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

function MapPinIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function MailIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}

function MenuIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

/* ───────── Mobile Nav Toggle (Client Component) ───────── */
function MobileNavScript() {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `
          document.addEventListener('DOMContentLoaded', function() {
            var btn = document.getElementById('mobile-menu-btn');
            var menu = document.getElementById('mobile-menu');
            if (btn && menu) {
              btn.addEventListener('click', function() {
                menu.classList.toggle('hidden');
              });
              menu.querySelectorAll('a').forEach(function(link) {
                link.addEventListener('click', function() {
                  menu.classList.add('hidden');
                });
              });
            }
          });
        `,
      }}
    />
  );
}

/* ───────── Data ───────── */

const misiItems = [
  {
    icon: FlagIcon,
    title: "Penghormatan Bangsa & Negara",
    description:
      "Pendidikan yang mengajarkan penghormatan kepada bangsa dan negara.",
  },
  {
    icon: GlobeIcon,
    title: "Menerima Keberagaman",
    description:
      "Pendidikan yang mengajarkan kesadaran untuk menerima perbedaan atau keberagaman.",
  },
  {
    icon: StarIcon,
    title: "Menggali Potensi Diri",
    description:
      "Pendidikan yang menggali potensi atau kekuatan diri untuk membantu orang lain atau masyarakat.",
  },
];

const timelineData = [
  {
    year: "1971",
    title: "Awal Pendirian: TK PUKO",
    description:
      "Sekolah ini pertama kali berdiri dengan nama yang mengikuti nama gereja induknya, yaitu Gereja PUKO (Persekutuan Umat Kristen Oikumene) di wilayah Tomang. Pada tahun pertama berdirinya, institusi ini hanya memiliki jenjang Taman Kanak-kanak (TK). Kondisi fasilitas pada masa itu masih sangat terbatas: kegiatan belajar mengajar bertempat dengan meminjam rumah warga di Tomang, dan gedung gereja yang digunakan pun masih berlantaikan tanah.",
  },
  {
    year: "1972",
    title: "Perkembangan Menjadi Sekolah Dasar",
    description:
      "Pada tahun 1972, sekolah mulai membuka jenjang Sekolah Dasar (SD). Operasional sekolah dilakukan di gedung Gereja PUKO dengan pembagian waktu penggunaan gedung yang spesifik: Senin sampai Sabtu digunakan sepenuhnya untuk kegiatan sekolah, sedangkan Minggu digunakan untuk ibadah gereja. Kegiatan rutin seperti upacara bendera setiap hari Senin dilakukan di jalan raya, yang saat itu dikenal dengan nama Jalan Siaga Raya.",
  },
  {
    year: "1977",
    title: "Lulusan Pertama SD Kelas 6",
    description:
      "Tahun 1977 menjadi catatan sejarah penting karena sekolah berhasil meluluskan angkatan pertama untuk siswa SD kelas 6.",
  },
  {
    year: "1978–1979",
    title: "Masa Transisi & Pembangunan Gedung",
    description:
      "Pada tahun 1978, terjadi perubahan kebijakan pemerintah mengenai tahun ajaran yang sebelumnya Januari\u2013Desember menjadi Juni\u2013Juli, sehingga siswa pada periode tersebut harus bersekolah selama 1,5 tahun (Januari 1978 hingga Juni 1979). Di tahun yang sama, pengurus gereja melakukan pembangunan gedung gereja. Karena gedung lama tidak dapat digunakan untuk kegiatan belajar, sekolah meminjam gedung SDN di Jalan Rawa Kepa sebagai tempat pembelajaran sementara.",
  },
  {
    year: "1971–2026",
    title: "Sekolah Kristen Samaria: 55 Tahun Dedikasi",
    description:
      "Meski pada awalnya dikenal sebagai Sekolah PUKO sesuai nama gerejanya, sekolah ini kemudian berkembang menjadi Sekolah Kristen Samaria. Saat ini, sekolah tersebut merayakan perjalanannya yang ke-55 tahun (1971\u20132026), menunjukkan dedikasi panjang dalam dunia pendidikan di wilayah Tomang, Jakarta.",
  },
];

const statsData = [
  { number: "55+", label: "Tahun Berdiri" },
  { number: "1971", label: "Tahun Pendirian" },
  { number: "TK & SD", label: "Jenjang Pendidikan" },
  { number: "Tomang", label: "Jakarta Barat" },
];

/* ───────── Page Component ───────── */

export default function Home() {
  return (
    <>
      <MobileNavScript />

      {/* ── Navbar ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <a href="#beranda" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center">
                <CrossIcon className="w-5 h-5 text-accent" />
              </div>
              <div className="leading-tight">
                <span className="font-bold text-primary text-sm sm:text-base">
                  Sekolah Kristen
                </span>
                <span className="block text-accent text-xs font-semibold -mt-0.5">
                  Samaria
                </span>
              </div>
            </a>

            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-primary-dark">
              <a href="#beranda" className="hover:text-accent transition">
                Beranda
              </a>
              <a href="#visi-misi" className="hover:text-accent transition">
                Visi & Misi
              </a>
              <a href="#sejarah" className="hover:text-accent transition">
                Sejarah
              </a>
              <a href="#kontak" className="hover:text-accent transition">
                Kontak
              </a>
            </div>

            {/* Mobile toggle */}
            <button
              id="mobile-menu-btn"
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition"
              aria-label="Toggle menu"
            >
              <MenuIcon className="w-6 h-6 text-primary" />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          id="mobile-menu"
          className="hidden md:hidden bg-white border-t border-gray-100"
        >
          <div className="px-4 py-3 space-y-1">
            <a
              href="#beranda"
              className="block px-3 py-2 rounded-lg text-sm font-medium text-primary-dark hover:bg-primary/5 transition"
            >
              Beranda
            </a>
            <a
              href="#visi-misi"
              className="block px-3 py-2 rounded-lg text-sm font-medium text-primary-dark hover:bg-primary/5 transition"
            >
              Visi & Misi
            </a>
            <a
              href="#sejarah"
              className="block px-3 py-2 rounded-lg text-sm font-medium text-primary-dark hover:bg-primary/5 transition"
            >
              Sejarah
            </a>
            <a
              href="#kontak"
              className="block px-3 py-2 rounded-lg text-sm font-medium text-primary-dark hover:bg-primary/5 transition"
            >
              Kontak
            </a>
          </div>
        </div>
      </nav>

      {/* ── Hero Section ── */}
      <section
        id="beranda"
        className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-dark via-primary to-primary-light hero-pattern pt-16"
      >
        {/* decorative circles */}
        <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute bottom-20 right-10 w-80 h-80 rounded-full bg-primary-light/20 blur-3xl" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-5 py-2 rounded-full text-sm font-medium mb-8 border border-white/20">
            <CrossIcon className="w-4 h-4 text-accent-light" />
            <span>Sejak 1971 &mdash; 55 Tahun Mengabdi</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tight">
            Sekolah Kristen
            <span className="block text-accent-light mt-2">Samaria</span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
            Terwujudnya generasi pemimpin yang mampu mengimplementasikan kasih
            kepada sesama ciptaan Tuhan.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#visi-misi"
              className="px-8 py-3.5 bg-accent text-primary-dark font-bold rounded-full shadow-lg hover:bg-accent-light transition-transform transform hover:scale-105"
            >
              Visi & Misi Kami
            </a>
            <a
              href="#sejarah"
              className="px-8 py-3.5 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-full border border-white/30 hover:bg-white/20 transition"
            >
              Sejarah Sekolah
            </a>
          </div>
        </div>

        {/* wave divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" className="w-full h-auto fill-white">
            <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L0,120Z" />
          </svg>
        </div>
      </section>

      {/* ── Stats Bar ── */}
      <section className="bg-white py-12">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
          {statsData.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-3xl md:text-4xl font-extrabold text-primary">
                {s.number}
              </p>
              <p className="text-sm text-gray-500 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Visi & Misi Section ── */}
      <section id="visi-misi" className="py-20 md:py-28 bg-section-bg">
        <div className="max-w-6xl mx-auto px-4">
          {/* Section header */}
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary font-semibold text-sm rounded-full mb-4">
              Visi & Misi
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-primary-dark">
              Landasan Pendidikan Kami
            </h2>
          </div>

          {/* Visi Card */}
          <div className="relative bg-gradient-to-br from-primary via-primary-light to-primary rounded-2xl p-8 md:p-12 text-white shadow-xl mb-16 overflow-hidden">
            <div className="absolute top-0 right-0 w-60 h-60 rounded-full bg-accent/10 blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="relative z-10 flex flex-col md:flex-row items-start gap-6">
              <div className="flex-shrink-0 w-16 h-16 bg-accent/20 rounded-2xl flex items-center justify-center">
                <HeartIcon className="w-8 h-8 text-accent-light" />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-3">Visi</h3>
                <p className="text-lg leading-relaxed text-white/90">
                  Terwujudnya generasi pemimpin yang mampu mengimplementasikan
                  kasih kepada sesama ciptaan Tuhan.
                </p>
              </div>
            </div>
          </div>

          {/* Misi Cards */}
          <div>
            <div className="text-center mb-10">
              <h3 className="text-2xl font-bold text-primary-dark flex items-center justify-center gap-3">
                <BookIcon className="w-7 h-7 text-accent" />
                Misi Kami
              </h3>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {misiItems.map((m, i) => (
                <div
                  key={i}
                  className="bg-white rounded-xl p-8 shadow-md hover:shadow-lg transition group border border-gray-100"
                >
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition">
                    <m.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h4 className="text-lg font-bold text-primary-dark mb-3">
                    {m.title}
                  </h4>
                  <p className="text-gray-600 leading-relaxed">
                    {m.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Sejarah / Timeline Section ── */}
      <section id="sejarah" className="py-20 md:py-28 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          {/* Section header */}
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-accent/10 text-accent font-semibold text-sm rounded-full mb-4">
              Sejarah
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-primary-dark">
              Perjalanan Kami
            </h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto">
              Dari TK PUKO di tahun 1971 hingga Sekolah Kristen Samaria yang
              kita kenal hari ini &mdash; 55 tahun dedikasi dalam pendidikan.
            </p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* center line */}
            <div className="timeline-line" />

            <div className="space-y-12">
              {timelineData.map((item, i) => {
                const isLeft = i % 2 === 0;
                return (
                  <div
                    key={i}
                    className="relative flex flex-col md:flex-row items-start"
                  >
                    {/* dot */}
                    <div className="timeline-dot" style={{ top: "1.5rem" }} />

                    {/* card */}
                    <div
                      className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${
                        isLeft
                          ? "md:mr-auto md:pr-8"
                          : "md:ml-auto md:pl-8"
                      }`}
                    >
                      <div className="bg-section-bg rounded-xl p-6 shadow-sm hover:shadow-md transition border border-gray-100">
                        <span className="inline-block px-3 py-1 bg-primary text-white text-xs font-bold rounded-full mb-3">
                          {item.year}
                        </span>
                        <h4 className="text-lg font-bold text-primary-dark mb-2">
                          {item.title}
                        </h4>
                        <p className="text-gray-600 text-sm leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── Nilai-nilai Section ── */}
      <section className="py-20 md:py-28 bg-section-bg">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary font-semibold text-sm rounded-full mb-4">
              Nilai-Nilai
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-primary-dark">
              Mengapa Sekolah Kristen Samaria?
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 text-center shadow-md hover:shadow-lg transition border border-gray-100">
              <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-5">
                <HeartIcon className="w-8 h-8 text-primary" />
              </div>
              <h4 className="text-lg font-bold text-primary-dark mb-3">
                Kasih Kristus
              </h4>
              <p className="text-gray-600 text-sm leading-relaxed">
                Pendidikan berlandaskan kasih Kristus yang mengajarkan siswa
                untuk mencintai sesama dan ciptaan Tuhan.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 text-center shadow-md hover:shadow-lg transition border border-gray-100">
              <div className="w-16 h-16 mx-auto rounded-full bg-accent/10 flex items-center justify-center mb-5">
                <UsersIcon className="w-8 h-8 text-accent" />
              </div>
              <h4 className="text-lg font-bold text-primary-dark mb-3">
                Komunitas Inklusif
              </h4>
              <p className="text-gray-600 text-sm leading-relaxed">
                Lingkungan yang menghargai keberagaman dan mengajarkan siswa
                menerima perbedaan.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 text-center shadow-md hover:shadow-lg transition border border-gray-100">
              <div className="w-16 h-16 mx-auto rounded-full bg-primary-light/10 flex items-center justify-center mb-5">
                <BookIcon className="w-8 h-8 text-primary-light" />
              </div>
              <h4 className="text-lg font-bold text-primary-dark mb-3">
                Pengalaman 55 Tahun
              </h4>
              <p className="text-gray-600 text-sm leading-relaxed">
                Lebih dari setengah abad pengalaman mendidik generasi pemimpin
                masa depan Indonesia.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Kontak / Contact Section ── */}
      <section id="kontak" className="py-20 md:py-28 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 bg-accent/10 text-accent font-semibold text-sm rounded-full mb-4">
              Kontak
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-primary-dark">
              Hubungi Kami
            </h2>
            <p className="text-gray-500 mt-3">
              Jangan ragu untuk menghubungi kami untuk informasi lebih lanjut.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center p-6 bg-section-bg rounded-xl">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <MapPinIcon className="w-6 h-6 text-primary" />
              </div>
              <h4 className="font-bold text-primary-dark mb-1">Alamat</h4>
              <p className="text-gray-600 text-sm">
                Tomang, Jakarta Barat
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-6 bg-section-bg rounded-xl">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <PhoneIcon className="w-6 h-6 text-primary" />
              </div>
              <h4 className="font-bold text-primary-dark mb-1">Telepon</h4>
              <p className="text-gray-600 text-sm">Hubungi sekolah kami</p>
            </div>

            <div className="flex flex-col items-center text-center p-6 bg-section-bg rounded-xl">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <MailIcon className="w-6 h-6 text-primary" />
              </div>
              <h4 className="font-bold text-primary-dark mb-1">Email</h4>
              <p className="text-gray-600 text-sm">Info sekolah</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-primary-dark text-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-10">
            {/* brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-9 h-9 rounded-full bg-accent/20 flex items-center justify-center">
                  <CrossIcon className="w-5 h-5 text-accent-light" />
                </div>
                <div className="leading-tight">
                  <span className="font-bold text-sm">Sekolah Kristen</span>
                  <span className="block text-accent-light text-xs font-semibold -mt-0.5">
                    Samaria
                  </span>
                </div>
              </div>
              <p className="text-white/60 text-sm leading-relaxed">
                Terwujudnya generasi pemimpin yang mampu mengimplementasikan
                kasih kepada sesama ciptaan Tuhan.
              </p>
            </div>

            {/* links */}
            <div>
              <h4 className="font-bold mb-4 text-accent-light">Navigasi</h4>
              <ul className="space-y-2 text-sm text-white/60">
                <li>
                  <a href="#beranda" className="hover:text-white transition">
                    Beranda
                  </a>
                </li>
                <li>
                  <a href="#visi-misi" className="hover:text-white transition">
                    Visi & Misi
                  </a>
                </li>
                <li>
                  <a href="#sejarah" className="hover:text-white transition">
                    Sejarah
                  </a>
                </li>
                <li>
                  <a href="#kontak" className="hover:text-white transition">
                    Kontak
                  </a>
                </li>
              </ul>
            </div>

            {/* info */}
            <div>
              <h4 className="font-bold mb-4 text-accent-light">Informasi</h4>
              <ul className="space-y-2 text-sm text-white/60">
                <li className="flex items-center gap-2">
                  <MapPinIcon className="w-4 h-4 flex-shrink-0" />
                  Tomang, Jakarta Barat
                </li>
                <li>Jenjang: TK & SD</li>
                <li>Berdiri sejak 1971</li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-8 border-t border-white/10 text-center text-sm text-white/40">
            &copy; {new Date().getFullYear()} Sekolah Kristen Samaria. Semua hak
            dilindungi.
          </div>
        </div>
      </footer>
    </>
  );
}
