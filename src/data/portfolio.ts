export interface NavLink {
  label: string;
  href: string;
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface EducationEntry {
  institution: string;
  degree: string;
  period: string;
  gpa?: string;
  thesis?: string;
}

export interface Certification {
  image?: string;
  title: string;
  issuer: string;
  date: string;
  description?: string;
  credentialId?: string;
}

export interface ExperienceEntry {
  dateRange: string;
  role: string;
  company: string;
  description: string;
  images?: string[];
  techStack: string[];
}

export interface Project {
  images: string[];
  imageFit?: 'cover' | 'contain';
  field: string;
  title: string;
  description: string;
  tags: string[];
  ctaLabel: string;
  ctaUrl: string;
}

export interface PortfolioData {
  personal: {
    avatar?: string;
    name: string;
    displayName: string;
    roles: string[];
  };
  nav: NavLink[];
  about: {
    headline: string;
    quote: string;
    quoteAuthor: string;
    body: string;
    status: string;
    location: string;
  };
  skills: SkillGroup[];
  education: EducationEntry[];
  certifications: Certification[];
  experience: ExperienceEntry[];
  projects: Project[];
  contact: {
    email: string;
    location: string;
    intro: string;
    whatsapp: { label: string; url: string };
    socials: { label: string; url: string }[];
  };
  footer: {
    location: string;
    copyright: string;
  };
}

export const portfolioData: PortfolioData = {
  personal: {
    avatar: '', // Kosong = otomatis memakai src/assets/profile.jpg
    name: 'fajriansidiq',
    displayName: 'Muhammad Fajrian Sidiq',
    roles: ['Business Analysis', 'Web Development', 'UI/UX Design', 'Data Visualization'],
  },

  nav: [
    { label: 'Beranda', href: '#home' },
    { label: 'Profil', href: '#about' },
    { label: 'Pendidikan', href: '#education' },
    { label: 'Pengalaman', href: '#experience' },
    { label: 'Proyek', href: '#projects' },
    { label: 'Kontak', href: '#contact' },
  ],

  about: {
    headline: 'Profil & Tech Stack',
    quote: 'Design is not just what it looks like and feels like. Design is how it works.',
    quoteAuthor: 'Steve Jobs',
    body:
      'Fresh graduate S1 Sistem Informasi Institut Teknologi Kalimantan dengan pengalaman dalam administrasi, pengolahan data, dan penyusunan laporan melalui kerja praktik di Dinas Tenanga Kerja dan Transmigrasi Penajam Paser Utara serta sebagai Sekretaris Sponsorship kepanitiaan INSPACE 2024. Memiliki kemampuan pengembangan web, UI/UX Design, dan visualisasi data melalui pembangunan Dashboard Visualisasi Portofolio CPL-CPMK untuk mendukung akreditasi program studi Sistem Informasi Institut Teknologi Kalimantan.',
    status: 'Tersedia untuk kerja dan proyek',
    location: 'Kalimantan Timur, Indonesia',
  },

  skills: [
    {
      category: 'Frontend',
      skills: ['HTML', 'CSS', 'TypeScript', 'React.js', 'Vue.js', 'Inertia.js', 'Vite', 'Tailwind CSS'],
    },
    {
      category: 'Backend',
      skills: ['Laravel', 'PHP', 'Node.js', 'RESTful API', 'MVC Architecture'],
    },
    {
      category: 'Database',
      skills: ['MySQL', 'PostgreSQL', 'Firebase Firestore', 'Supabase'],
    },
    {
      category: 'Pemodelan Sistem',
      skills: [
        'Google Colab',
        'Git',
        'GitHub',
        'GitHub Actions',
        'ArchiMate',
        'Bizagi Modeler',
        'Cisco Packet Tracer',
      ],
    },
    {
      category: 'Desain',
      skills: ['Figma', 'Canva', 'Adobe Illustrator'],
    },
    {
      category: 'Administrasi',
      skills: [
        'Microsoft Excel',
        'Microsoft Word',
        'Microsoft PowerPoint',
        'Google Docs',
        'Google Spreadsheet',
      ],
    },
    {
      category: 'Bahasa',
      skills: ['Indonesia (Native)', 'Inggris (Conversational)'],
    },
  ],

  education: [
    {
      institution: 'Institut Teknologi Kalimantan',
      degree: 'Sarjana, Sistem Informasi (S.Kom)',
      period: 'Agustus 2022 – Agustus 2026',
      gpa: '3.66 / 4.00',
      thesis:
        'Pengembangan Dashboard Visualisasi Portofolio Hubungan CPL-CPMK Untuk Mendukung Akreditasi Pada Kriteria Relevansi Pendidikan Dengan Menggunakan Metode Design Thinking',
    },
    {
      institution: 'SMAN 1 Penajam Paser Utara',
      degree: 'Sekolah Menengah Atas (SMA)',
      period: 'Juli 2019 – Juli 2022',
    },
  ],

  certifications: [
    {
      image:
        '/images/certificates/E-Certificate AI Training Students x Institut Teknologi Kalimantan (Balikpapan) 2026_page-0001.jpg',
      title: 'Peningkatan Kompetensi dan Literasi Digital Mahasiswa Melalui AI',
      issuer: 'Generation Girl',
      date: '12 – 16 April 2026',
      credentialId: 'YGMB/CERT/2026/4/0400',
    },
    {
      image: '/images/certificates/M Fajrian Sidiq_Sertifikat_WORKER_page-0001.jpg',
      title: 'Workshop Keprofesian (WORKER) – Starting Your Web Development Journey with Laravel',
      issuer: 'HMSI Institut Teknologi Kalimantan',
      date: '15 – 16 Maret 2025',
      credentialId: '077/SFT-Pst/KESMA/ISTANAVA/HMSI/IV/2025',
    },
    {
      image: '/images/certificates/M Fajrian Sidiq_Sertifikat_EKSPRESI_page-0001.jpg',
      title: 'Edukasi dan Pelatihan Kreatif Sistem Informasi (EKSPRESI) – From Idea to Reality: Transforming Ideas into Visual with Figma',
      issuer: 'HMSI Institut Teknologi Kalimantan',
      date: '20 Oktober 2024',
      credentialId: '2120/SFT-Pst/MEDFO/SYNERGIA/HMSI/I/2025',
    },
  ],

  experience: [
    {
      dateRange: 'Jan 2025 – Feb 2025',
      role: 'Magang, Divisi Perencanaan Program dan Keuangan',
      company: 'Dinas Tenaga Kerja dan Transmigrasi Kabupaten Penajam Paser Utara',
      description:
        'Bertanggung jawab mengolah dan memindahkan berbagai dokumen administrasi guna mendukung kelancaran operasional Divisi Perencanaan Program dan Keuangan, termasuk menyusun serta menyiapkan Laporan Penutupan Kas, Laporan Rencana Kerja, Laporan Kinerja Instansi Pemerintah (LKIP), dan berkas administrasi OPD. Selain tugas administratif, turut berkontribusi secara teknis dengan memperbaiki website SIAP GERAK serta merancang ulang tampilan UI/UX website profil instansi menggunakan Figma melalui pendekatan metode Design Thinking.',
      images: ['/images/experience/Disnaker_1.jpeg'],
      techStack: ['Desain UI/UX', 'Design Thinking', 'Pengembangan Web', 'Figma'],
    },
    {
      dateRange: 'Jan 2024 – Agu 2024',
      role: 'Sekretaris, Divisi Sponsorship',
      company: 'INSPACE ITK 2024',
      description:
        'Bertanggung jawab menyusun proposal kerja sama, mengelola dokumen administrasi sponsorship, serta menyiapkan penawaran kepada calon sponsor. Aktif mengoordinasikan komunikasi dan tindak lanjut kerja sama dengan sponsor maupun media partner, hingga berkontribusi dalam pencapaian target pendanaan sebesar Rp10 juta melalui perolehan 7 sponsor dan 20+ media partner.',
      images: [
        '/images/experience/INSPACE2024_1.jpeg',
        '/images/experience/INSPACE2024_2.jpeg',
      ],
      techStack: ['Administrasi', 'Koordinasi Sponsorship', 'Dokumentasi'],
    },
    {
      dateRange: 'Mar 2023 – Okt 2023',
      role: 'Staf Kepanitiaan, Divisi Sponsorship',
      company: 'INSPACE ITK 2023',
      description:
        'Berperan dalam mengidentifikasi dan menghubungi calon sponsor potensial serta menyiapkan proposal dan materi penawaran kerja sama. Turut berkontribusi melampaui target pendanaan dengan pencapaian dana sebesar Rp20 juta dari target Rp10 juta, yang didukung oleh 5+ sponsor dan 15+ media partner.',
      images: [
        '/images/experience/INSPACE2023_1.jpeg',
        '/images/experience/INSPACE2023_2.jpeg',
      ],
      techStack: ['Komunikasi', 'Kerja Sama Tim', 'Manajemen Sponsorship'],
    },
  ],

  projects: [
    {
      images: [
        '/images/project/project1-1.jpg',
        '/images/project/project1-2.png',
        '/images/project/project1-3.png',
      ],
      imageFit: 'cover',
      field: 'Website Pemerintah',
      title: 'Redesign Website Profile Disnakertrans PPU',
      description:
        'Redesign website profil Dinas Tenaga Kerja dan Transmigrasi Kabupaten Penajam Paser Utara dengan metode Design Thinking, dari wireframe dan prototipe Figma sampai evaluasi dan presentasi, di samping perbaikan website SIAP GERAK.',
      tags: ['Figma', 'UI/UX Design', 'Design Thinking', 'Prototyping'],
      ctaLabel: 'Lihat Prototype',
      ctaUrl:
        'https://www.figma.com/proto/vmH7HuLjYSOGgDSkk081m1/KP?t=NA37Auys9M8XZCQx-1&scaling=scale-down-width&content-scaling=fixed&page-id=0%3A1&node-id=375-812',
    },
    {
      images: [
        '/images/project/project2-1.jpg',
        '/images/project/project2-2.png',
        '/images/project/project2-3.png',
      ],
      imageFit: 'cover',
      field: 'Aplikasi Web',
      title: 'Dashboard Visualisasi Portofolio CPL-CPMK',
      description:
        'Dashboard visualisasi hubungan CPL-CPMK untuk mendukung akreditasi pada kriteria Relevansi Pendidikan di Program Studi Sistem Informasi ITK. Sistem dashboard ini mentransformasi proses pelaporan dari cara manual menjadi tersistem, sehingga membantu 15 dosen dalam mengelola dan memantau pemetaan lebih dari 70+ mata kuliah selama periode 5 tahun secara lebih efektif.',
      tags: ['Laravel', 'MySQL', 'PHP', 'Tailwind CSS', 'REST API'],
      ctaLabel: 'Source Code',
      ctaUrl: 'https://github.com/fajriansidiq22/cplcpmk-dashboard',
    },
    {
      images: [
        '/images/project/project3-1.png',
        '/images/project/project3-2.png',
        '/images/project/project3-3.png',
      ],
      imageFit: 'contain',
      field: 'UI/UX Design · Mobile App',
      title: 'Hydrolink',
      description:
        'Aplikasi digital yang dirancang untuk mengatasi keterbatasan akses air bersih dengan menghubungkan penjual dan pembeli melalui layanan pengiriman yang cepat dan aman. Dilengkapi fitur pembelian air minum, perlengkapan air, serta pembayaran tagihan PDAM untuk memastikan kemudahan dan keandalan akses air bersih bagi masyarakat.',
      tags: ['Figma', 'UI/UX Design', 'Mobile App', 'Prototyping'],
      ctaLabel: 'Lihat Prototype',
      ctaUrl:
        'https://www.figma.com/proto/zEs2TxXdBEQ7I2aln1mp2A/HydroLink?node-id=1-8275&t=zNq6eE9LsN7xc624-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A8275&show-proto-sidebar=1',
    },
    {
      images: [
        '/images/project/Project4-1.png',
        '/images/project/Project4-2.png',
        '/images/project/Project4-3.png',
      ],
      imageFit: 'cover',
      field: 'Web Game',
      title: 'BoomSweeper',
      description:
        'Pengembangan game Minesweeper berbasis web dengan antarmuka yang lebih interaktif dan panduan bermain yang jelas. Dibangun menggunakan HTML, CSS, dan JavaScript dengan fitur pilihan tingkat kesulitan, kontrol klik kiri dan kanan mouse untuk penandaan bom, serta penghitung waktu permainan.',
      tags: ['HTML', 'CSS', 'JavaScript', 'Web Game'],
      ctaLabel: 'Lihat Demo',
      ctaUrl: 'https://fajriansidiq22.github.io/boomsweeper/',
    },
    {
      images: [
        '/images/project/project5-1.png',
        '/images/project/project5-2.png',
        '/images/project/project5-3.png',
      ],
      imageFit: 'cover',
      field: 'Web Application',
      title: 'Travesta',
      description:
        'Aplikasi web yang menyajikan informasi dan rekomendasi destinasi wisata di seluruh Indonesia. Dirancang untuk membantu masyarakat dan wisatawan menemukan tujuan wisata menarik berdasarkan beragam kategori seperti pantai, pegunungan, alam, kota, budaya, dan kuliner.',
      tags: ['Web Development', 'HTML', 'CSS', 'JavaScript'],
      ctaLabel: 'Source Code',
      ctaUrl: 'https://github.com/fajriansidiq22/travesta',
    },
  ],

  contact: {
    email: 'fajriansidiq@gmail.com',
    location: 'Kalimantan Timur, Indonesia. Tersedia remote atau tatap muka.',
    intro: 'Terbuka untuk kerja penuh waktu, proyek freelance, dan diskusi kolaborasi.',
    whatsapp: { label: '+62 851-1707-5454', url: 'https://wa.me/6285117075454' },
    socials: [
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/muhammad-fajrian-sidiq-1147641a0/' },
      { label: 'GitHub', url: 'https://github.com/fajriansidiq22' },
    ],
  },

  footer: {
    location: 'Kalimantan Timur, Indonesia',
    copyright: '© 2026 Muhammad Fajrian Sidiq. Seluruh hak cipta dilindungi.',
  },
};
