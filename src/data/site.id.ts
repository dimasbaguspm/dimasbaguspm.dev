import type { Content } from "./site";

export const idContent: Content = {
  site: {
    url: "https://dimasbaguspm.dev",
    description:
      "Dimas Bagus Prayogo Mukti - Professional Product Engineer di Yogyakarta. Bikin aplikasi web, backend, dan tools yang bantu bisnis tumbuh.",
    ogImage: "/og/id/home.png",
  },
  identity: {
    name: "Dimas Bagus Prayogo Mukti",
    shortName: "Dimas Mukti",
    handle: "dimasbaguspm",
    role: "Professional Product Engineer",
    headline:
      "Bantu bisnis tumbuh lewat solusi digital yang lebih cepat, nyaman dipakai, dan hasilnya kerasa. Mulai dari bikin performa lebih ngebut sampai produk yang lebih siap menghasilkan.",
    location: "Yogyakarta, Indonesia",
    timezone: "Asia/Jakarta",
    availability: "Terbuka untuk proyek freelance dan konsultasi",
    email: "dimas.bagus.pm@gmail.com",
    links: [
      { label: "GitHub", href: "https://github.com/dimasbaguspm" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/dimasbaguspm" },
      { label: "X", href: "https://x.com/dimasbaguspm" },
    ],
    summary:
      "Software developer dengan 6 tahun pengalaman bantu tim bikin web app, backend, dan tools yang gampang diandalkan. Sudah biasa memimpin tim 10+ developer, dari junior sampai senior, lewat mentoring, bantuan teknis, arahan, dan dukungan sehari-hari. Fokus ke komunikasi yang jelas, kolaborasi yang jujur, dan kerja yang tuntas.",
  },
  services: [
    {
      slug: "web-apps",
      title: "Aplikasi Web & Dashboard",
      tagline: "Ubah ide jadi tools yang beneran kepakai orang.",
      summary:
        "Bikin aplikasi web dan dashboard yang bantu tim kerja lebih cepat dan ambil keputusan lebih tepat.",
      deliverables: [
        "Dashboard bisnis dan tools internal",
        "Aplikasi web untuk pelanggan",
        "Tampilan rapi yang gampang dipakai",
      ],
      audience: "Tim yang butuh produk digital praktis buat kerja harian atau layanan pelanggan.",
      relatedProjectSlugs: ["spenicle", "noxis", "manhes"],
      relatedTags: ["astro", "writing"],
    },
    {
      slug: "backend-apis",
      title: "Backend & API",
      tagline: "Biar sistem di belakang produkmu jalan mulus.",
      summary:
        "Bangun sistem, API, dan alur data yang bikin produk tetap stabil meski makin besar.",
      deliverables: [
        "API dan integrasi antar sistem",
        "Otomatisasi data dan alur kerja",
        "Fondasi yang kuat buat fitur baru",
      ],
      audience: "Bisnis yang butuh sistem andal di belakang produknya.",
      relatedProjectSlugs: ["noxis", "spenicle", "manhes"],
      relatedTags: ["astro"],
    },
    {
      slug: "performance-growth",
      title: "Audit Performa",
      tagline: "Cari tahu apa yang bikin produk lambat dan menghambat pertumbuhan.",
      summary:
        "Cek kecepatan, alur pengguna, dan hambatan teknis buat ningkatin performa sekaligus hasil bisnis.",
      deliverables: [
        "Cek kecepatan dan performa",
        "Perbaikan alur pengguna dan konversi",
        "Rekomendasi jelas buat perkembangan digital",
      ],
      audience:
        "Tim yang kehilangan pengguna karena halaman lambat, alur ribet, atau peluang digital yang kelewat.",
      relatedProjectSlugs: ["uncover64", "syntaxdiff"],
      relatedTags: ["review"],
    },
    {
      slug: "team-leadership",
      title: "Leadership Tim Developer",
      tagline: "Bantu tim bergerak ke arah yang sama.",
      summary:
        "Pendampingan langsung buat tim developer, dengan komunikasi jelas dan pengiriman kerja yang stabil.",
      deliverables: [
        "Memimpin 10+ developer, junior sampai senior",
        "Mentoring, bantuan teknis, arahan, dan dukungan",
        "Perencanaan, review, dan koordinasi tim",
      ],
      audience: "Tim yang butuh arah lebih jelas dan kolaborasi yang lebih sehat.",
      relatedProjectSlugs: ["versaur"],
      relatedTags: ["life"],
    },
    {
      slug: "mentorship",
      title: "Mentoring",
      tagline: "Bantu developer berkembang lewat arahan yang praktis.",
      summary:
        "Dampingi developer dengan pengalaman nyata, masukan, dan rasa percaya diri buat ambil pekerjaan yang lebih besar.",
      deliverables: [
        "Mentoring satu-on-satu atau buat tim",
        "Review kode dan arahan belajar",
        "Dukungan perkembangan karier dan skill",
      ],
      audience: "Developer atau tim yang mau berkembang lebih cepat dengan dukungan yang pas.",
      relatedProjectSlugs: ["versaur", "syntaxdiff"],
      relatedTags: ["writing"],
    },
    {
      slug: "monitoring-reliability",
      title: "Monitoring & Keandalan",
      tagline: "Tangkap masalah sebelum pengguna merasakannya.",
      summary:
        "Siapkan monitoring dan pengecekan biar masalah cepat ketahuan dan bisa dibenahi dengan tenang.",
      deliverables: [
        "Setup monitoring dan alert",
        "Pelacakan error dan health check",
        "Lebih pede saat rilis",
      ],
      audience: "Produk yang ingin lebih sedikit kejutan setelah rilis.",
      relatedProjectSlugs: ["noxis", "bundlestate"],
      relatedTags: ["review"],
    },
    {
      slug: "qa-engineering",
      title: "QA Engineering",
      tagline: "Rilis dengan lebih sedikit bug dan lebih pede.",
      summary:
        "Bikin proses testing yang praktis supaya masalah ketahuan sebelum sampai ke pelanggan.",
      deliverables: [
        "Rencana tes dan regression check",
        "Alur QA manual dan otomatis",
        "Pengecekan kualitas sebelum rilis",
      ],
      audience: "Tim yang mau gerak cepat tanpa bikin kepercayaan pelanggan rusak.",
      relatedProjectSlugs: ["syntaxdiff", "bundlestate"],
      relatedTags: ["writing"],
    },
    {
      slug: "security-review",
      title: "Security & Uji Penetrasi",
      tagline: "Temukan celah sebelum jadi masalah beneran.",
      summary:
        "Review risiko keamanan umum dan bantu rapatkan produk sebelum masalah sampai ke pengguna.",
      deliverables: [
        "Uji penetrasi dan review risiko",
        "Cek celah keamanan dan saran perbaikannya",
        "Kebiasaan rilis yang lebih aman",
      ],
      audience: "Bisnis yang menyimpan data pengguna dan pengin tidur lebih tenang.",
      relatedProjectSlugs: ["syntaxdiff", "uncover64"],
      relatedTags: ["review"],
    },
    {
      slug: "deployment-care",
      title: "Deployment & Perawatan Website",
      tagline: "Online-kan produknya, lalu biar kami rawat tetap sehat.",
      summary:
        "Jasa website & deploy VPS: website aman, ter-backup, dan online mulai Rp 50.000/bulan.",
      deliverables: [
        "Setup VPS, domain, SSL, dan environment",
        "Monitoring, update keamanan, dan backup harian",
        "Bantuan perubahan kecil dan support WhatsApp",
      ],
      audience:
        "Tim produk yang butuh bantuan deploy dan pemilik usaha kecil yang mau websitenya diurus.",
      relatedProjectSlugs: ["noxis", "spenicle"],
      relatedTags: ["review", "writing"],
    },
  ],
  differentiators: [
    {
      title: "Leadership yang bikin kerja tetap jalan",
      text: "Pengalaman memimpin 10+ developer, junior sampai senior, lewat mentoring, bantuan teknis, arahan, dan dukungan.",
    },
    {
      title: "Komunikasi yang jelas",
      text: "Nyaman ngobrol dengan klien, rekan tim, dan stakeholder biar semua orang tetap satu arah.",
    },
    {
      title: "Terbiasa kerja pakai bahasa Inggris",
      text: "Bisa kolaborasi dan komunikasi pakai bahasa Inggris dengan tim lokal maupun internasional.",
    },
    {
      title: "Gampang masuk ke proyek yang sudah jalan",
      text: "Bisa lanjutin proyek yang sedang berjalan atau masuk ke codebase lama dan bikin lebih rapi.",
    },
    {
      title: "Dibuat buat kebutuhan bisnis nyata",
      text: "Fokus ke solusi yang ningkatin performa, bantu pertumbuhan, dan selesaikan masalah yang tepat.",
    },
    {
      title: "Ikut pegang dari awal sampai akhir",
      text: "Dari rencana dan bikin sampai rilis dan tindak lanjut, kerjanya praktis dan bisa diandalkan.",
    },
  ],
  skills: [
    {
      group: "Frontend",
      items: [
        "React",
        "Angular",
        "TypeScript",
        "CSS",
        "Aksesibilitas (a11y)",
        "Internasionalisasi (i18n)",
        "Module federation",
      ],
    },
    {
      group: "Backend",
      items: ["Node.js", "PHP", "Go", "REST API", "Alur kerja data"],
    },
    {
      group: "Mobile",
      items: ["React Native", "Flutter", "Kotlin"],
    },
    {
      group: "DevOps",
      items: [
        "Docker",
        "Terraform",
        "Jenkins",
        "CI/CD",
        "Docker Swarm",
        "Dokploy",
        "Coolify",
        "Cloudflare Tunnel",
      ],
    },
    {
      group: "Monitoring",
      items: ["Grafana", "Kibana", "Prometheus", "Loki", "Alloy", "pprof"],
    },
    {
      group: "Database",
      items: ["MySQL", "MariaDB", "PostgreSQL", "MongoDB", "DuckDB"],
    },
  ],
  experience: [
    {
      company: "Grab",
      context: "Kontraktor via SoftwareSeni",
      location: "Indonesia",
      period: "Feb 2026 - Sekarang",
      roles: [
        {
          title: "Senior Software Developer",
          period: "Feb 2026 - Sekarang",
          current: true,
          bullets: [
            "Bangun dan tingkatkan solusi software yang dipakai dalam skala besar.",
            "Kerja bareng tim produk dan engineering buat ngirim fitur yang andal.",
          ],
        },
      ],
    },
    {
      company: "SoftwareSeni",
      location: "Yogyakarta, Indonesia",
      period: "Des 2021 - Sekarang",
      roles: [
        {
          title: "Lead Software Developer",
          period: "Mar 2025 - Sekarang",
          current: true,
          bullets: [
            "Memimpin tim 10+ developer, dari junior sampai senior, lewat mentoring, bantuan teknis, arahan, dan dukungan.",
            "Pegang perencanaan teknis dan pengembangan harian buat proyek web.",
            "Kolaborasi dengan stakeholder buat ngubah kebutuhan jadi fitur yang siap dipakai.",
          ],
        },
        {
          title: "Software Developer",
          period: "Des 2024 - Feb 2025",
          bullets: [
            "Bangun dan rawat fitur aplikasi web pakai React dan Node.",
            "Kerja sama erat dengan tim buat memenuhi kebutuhan klien.",
          ],
        },
        {
          title: "Software Developer",
          period: "Des 2021 - Nov 2024",
          bullets: [
            "Kembangin fitur buat software real estate Reapit sebagai bagian dari tim augmented full-time di Inggris.",
            "Rawat library frontend bersama dan tooling developer internal.",
          ],
        },
      ],
    },
    {
      company: "Reapit",
      context: "Kontraktor via SoftwareSeni",
      location: "Inggris (remote)",
      period: "Des 2021 - Feb 2026 · 4 thn 3 bln",
      roles: [
        {
          title: "Senior Software Developer",
          period: "Des 2021 - Feb 2026",
          bullets: [
            "Bangun ulang aplikasi desktop CMS jadi pengalaman web responsif dengan prioritas aksesibilitas dan i18n.",
            "Skalakan codebase dari monolith ke monorepo, repo terpisah, dan module federation.",
            "Lakukan riset, kembangkan fitur, dan rutin demo produk ke stakeholder di Inggris.",
            "Pimpin tim frontend, bagi tugas, dan bimbing developer lain.",
            "Rawat tools developer experience internal, termasuk shared UI library dan API explorer.",
            "Pantau kondisi setelah deployment dan debug masalah khusus browser.",
          ],
        },
      ],
    },
    {
      company: "dimasbaguspm",
      context: "B2B SaaS dan tools open-source independen",
      location: "Yogyakarta, Indonesia",
      period: "Sep 2026 - Sekarang",
      roles: [
        {
          title: "Founder & Indie Developer",
          period: "Sep 2026 - Sekarang",
          current: true,
          bullets: [
            "Bangun dan jalankan API B2B SaaS independen serta tools developer open-source.",
            "Tangani arsitektur, backend, deployment, dan operasional dari awal sampai akhir.",
          ],
        },
      ],
    },
    {
      company: "ZonaPendidikan",
      context: "Platform promosi event edukasi seperti lomba, webinar, dan diskusi",
      location: "Sleman, Indonesia",
      period: "Mar 2020 - Nov 2021 · 1 thn 9 bln",
      roles: [
        {
          title: "Full Stack Engineer",
          period: "Mar 2020 - Nov 2021",
          bullets: [
            "Bangun dan rawat platform full-stack buat promosi event edukasi.",
            "Pegang fitur dari awal sampai akhir, dari frontend sampai backend.",
          ],
        },
      ],
    },
  ],
  education: [
    {
      institution: "Universitas Negeri Yogyakarta",
      degree: "Sarjana",
      field: "Geografi dan Kartografi",
      period: "Jan 2018 - Nov 2021",
    },
  ],
  certifications: [
    "Front End Development Libraries",
    "JavaScript Algorithms and Data Structures",
    "What's Working in the COVID-19 Response Using GIS",
    "CSS Certificate",
    "React (Basic) Certificate",
  ],
  languages: [
    { name: "Inggris", level: "Profesional penuh" },
    { name: "Bahasa Indonesia", level: "Bahasa ibu / dwibahasa" },
    { name: "Mandarin", level: "Dasar" },
  ],
  projects: [
    {
      slug: "snaptojson",
      name: "SnapToJSON",
      summary:
        "Ubah struk, invoice, rekening koran, dan PDF jadi JSON terstruktur buat dipakai di aplikasimu - dengan console buat kelola proyek, schema, dan kredit prabayar.",
      stack: ["Go", "React", "MySQL"],

      kinds: ["saas", "private"],
      links: [{ label: "Website", href: "https://snaptojson.com" }],
      highlights: [
        "Kredit nggak pernah kedaluwarsa; pack kasih budget 30 hari untuk satu proyek",
        "Proyek pertama dapat trial gratis 14 hari: 100 kredit ($0.10); paket berbayar menggantikan trial",
        "Mulai proyek dari preset, atau tambahkan preset ke proyek yang sudah ada",
        "Playground cuma nampilin preset yang ditambahkan ke proyek itu",
        "Edit schema lewat editor visual; admin bisa ubah cover proyek",
      ],
      featured: true,
    },
    {
      slug: "spenicle",
      name: "Spenicle",
      summary:
        "Pelacak pengeluaran self-hosted berbasis Go: satu binary, satu file SQLite, satu container. Catat cepat, rapikan belakangan dengan ledger double-entry, anggaran, dan laporan.",
      stack: ["Go", "SQLite"],

      kinds: ["self-hosted"],
      links: [
        { label: "GitHub", href: "https://github.com/dimasbaguspm/spenicle" },
        { label: "Demo", href: "http://dimasbaguspm.github.io/spenicle/" },
      ],
      highlights: [
        "Pelacak pengeluaran Go: satu binary, satu file database, satu container",
        "Catat lewat ketik, foto, suara, rekening koran, atau email - rapikan belakangan",
        "Ledger double-entry dengan nominal presisi; tanpa hapus, cuma reverse atau koreksi",
        "Kartu, paylater, pinjaman, anggaran, rencana berulang, dan laporan",
        "Aplikasi mobile, multi-database, dan dukungan agen lewat MCP/OpenAPI",
      ],
      featured: true,
    },
    {
      slug: "zonapublikasi",
      name: "ZonaPublikasi",
      summary:
        "Pembuat situs statis AI tanpa kode yang mengubah brief singkat jadi website lengkap - buat usaha, acara, undangan, dan halaman pribadi.",
      stack: ["Go", "React", "MySQL", "S3"],

      kinds: ["saas", "private"],
      links: [{ label: "Website", href: "https://zonapublikasi.com" }],
      highlights: [
        "Pembuat situs AI untuk usaha kecil, acara, dan undangan pernikahan",
        "8 tema, 40 varian section, 7 template starter, dan background animasi opsional",
        "AI nulis kontennya; mesin layout milih desain valid baru tiap generate, dan reroll jalan tanpa panggil AI lagi",
        "Nggak pernah ngarang harga atau alamat; foto maksimal 6; link referensi cuma buat inspirasi gaya, bukan nyalin kode",
        "Situs statis mandiri yang aman, dengan edit template admin dan live preview",
      ],
      featured: true,
    },
    {
      slug: "noxis",
      name: "Noxis",
      summary: "Tata kelola dan operasional database dalam satu tempat.",
      stack: ["Go"],

      kinds: ["self-hosted"],
      links: [{ label: "GitHub", href: "https://github.com/dimasbaguspm/noxis" }],
      featured: true,
    },
    {
      slug: "manhes",
      name: "Manhes",
      summary: "Library manga self-hosted yang ambil metadata dan chapter dari berbagai sumber.",
      stack: ["Go"],

      kinds: ["self-hosted"],
      links: [{ label: "GitHub", href: "https://github.com/dimasbaguspm/manhes" }],
      featured: true,
    },
    {
      slug: "murahga",
      name: "murahga?",
      summary:
        "Pelacak harga barang buat jawab 'murah gak sih?' sebelum checkout - nunjukin apakah harga hari ini termurah dalam 30 hari, wajar, atau sebaiknya tunggu dulu.",
      stack: ["React Router", "TypeScript", "SQLite"],
      kinds: ["saas", "private"],
      links: [{ label: "Website", href: "https://murahga.dimasbaguspm.dev" }],
      highlights: [
        "Jawab 'murah gak sih?' dengan sinyal termurah 30 hari, wajar, atau tunggu dulu",
        "Harga harian WIB, grafik 30 hari, kategori, dan koleksi pilihan",
        "Halaman produk yang bisa dicari dengan kode SKU pendek dan gambar Shopee ter-cache",
        "Console admin privat buat harga, katalog, koleksi, dan kartu Studio siap TikTok",
        "Aplikasi React SSR dengan SQLite, login admin Better Auth, dan cache publik yang langsung refresh",
      ],
      featured: false,
    },
    {
      slug: "syntaxdiff",
      name: "SyntaxDiff",
      summary:
        "Diff berbasis struktur sintaks untuk 36 bahasa, jalan di browser dan nggak ngirim data ke mana-mana.",
      stack: ["TypeScript", "Developer tools"],

      kinds: ["self-hosted"],
      links: [
        { label: "GitHub", href: "https://github.com/dimasbaguspm/syntaxdiff" },
        { label: "Website", href: "https://syntaxdiff.dimasbaguspm.dev" },
      ],
      featured: false,
    },
    {
      slug: "uncover64",
      name: "Uncover64",
      summary:
        "Toolkit Base64 tanpa server - encode, decode, kompres, dan diff langsung di browser.",
      stack: ["TypeScript", "Privasi"],

      kinds: ["self-hosted"],
      links: [{ label: "GitHub", href: "https://github.com/dimasbaguspm/uncover64" }],
      featured: false,
    },
    {
      slug: "versaur",
      name: "Versaur",
      summary: "Library komponen UI yang bisa dipakai di framework apa saja.",
      stack: ["TypeScript", "Design system"],

      kinds: ["self-hosted"],
      links: [{ label: "GitHub", href: "https://github.com/dimasbaguspm/versaur" }],
      featured: false,
    },
    {
      slug: "bundlestate",
      name: "BundleState",
      summary:
        "Dashboard diagnostik SPA client-side tanpa konfigurasi buat bundle JavaScript dan TypeScript.",
      stack: ["TypeScript", "Developer tools"],

      kinds: ["self-hosted"],
      links: [{ label: "GitHub", href: "https://github.com/dimasbaguspm/bundlestate" }],
      featured: false,
    },
  ],
  testimonials: [],
};
