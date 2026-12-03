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
  image?: string;
  field: string;
  title: string;
  description: string;
  tags: string[];
  liveUrl: string;
  sourceUrl: string;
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
      image: '/project1.jpg',
      field: 'Website Pemerintah',
      title: 'Redesign Website Profile Disnakertrans PPU',
      description:
        'Redesign website profil Dinas Tenaga Kerja dan Transmigrasi Kabupaten Penajam Paser Utara dengan metode Design Thinking, dari wireframe dan prototipe Figma sampai evaluasi dan presentasi, di samping perbaikan website SIAP GERAK.',
      tags: ['Figma', 'UI/UX Design', 'Design Thinking', 'Prototyping'],
      liveUrl:
        'https://www.figma.com/proto/xx86fwDMAMQDmdrEli8t0k/Project-KP?node-id=62-5998&t=UIIQyQPW0uyFE7iq-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1',
      sourceUrl: '#',
    },
    {
      image: '/project2.jpg',
      field: 'Aplikasi Web',
      title: 'Dashboard Visualisasi Portofolio CPL-CPMK',
      description:
        'Dashboard visualisasi hubungan CPL-CPMK untuk mendukung akreditasi pada kriteria Relevansi Pendidikan di program studi Sistem Informasi ITK.',
      tags: ['Laravel', 'MySQL', 'PHP', 'Tailwind CSS', 'REST API'],
      liveUrl: '#',
      sourceUrl: '#',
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
