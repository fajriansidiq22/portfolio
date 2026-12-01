export interface NavLink {
  label: string;
  href: string;
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface Education {
  degree: string;
  dateRange: string;
  program: string;
  description: string;
  details: { label: string; value: string }[];
}

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  description: string;
}

export interface ExperienceEntry {
  dateRange: string;
  role: string;
  company: string;
  description: string;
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
    heroBio: string;
  };
  nav: NavLink[];
  about: {
    headline: string;
    intro: string;
    quote: string;
    body: string;
    status: string;
    location: string;
  };
  skills: SkillGroup[];
  education: Education;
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
    roles: ['Web Developer', 'UI/UX Designer', 'Data Analyst', 'Data Visualization'],
    heroBio:
      'Lulusan Sistem Informasi Institut Teknologi Kalimantan. Saya mengerjakan pengembangan web, desain UI/UX, dan visualisasi data, dari prototipe Figma sampai aplikasi Laravel dan React.',
  },

  nav: [
    { label: 'Beranda', href: '#home' },
    { label: 'Tentang & Keahlian', href: '#about' },
    { label: 'Pendidikan', href: '#education' },
    { label: 'Pengalaman', href: '#experience' },
    { label: 'Proyek', href: '#projects' },
    { label: 'Kontak', href: '#contact' },
  ],

  about: {
    headline: 'Profil & Tech Stack',
    intro:
      'Lulusan Sistem Informasi Institut Teknologi Kalimantan (ITK) dengan minat pada pengembangan web, desain UI/UX, dan visualisasi data.',
    quote:
      'Saya tertarik merancang dan mengembangkan solusi digital yang fungsional, ramah pengguna, dan sesuai kebutuhan pengguna.',
    body:
      'Selama kuliah saya mengerjakan pengembangan web, perancangan antarmuka dan prototipe di Figma, analisis sistem, pemodelan proses bisnis, serta pengolahan data. Kepanitiaan kampus dan magang di Dinas Tenaga Kerja dan Transmigrasi Kabupaten Penajam Paser Utara melatih komunikasi, koordinasi, dan kerja tim saya.',
    status: 'Tersedia untuk kerja dan proyek',
    location: 'Kalimantan Timur, Indonesia',
  },

  skills: [
    {
      category: 'Frontend',
      skills: ['HTML', 'CSS', 'TypeScript', 'React', 'Vue', 'Inertia.js', 'Vite', 'Tailwind CSS'],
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
      category: 'Tools',
      skills: ['Figma', 'Git', 'GitHub', 'GitHub Actions', 'VS Code'],
    },
  ],

  education: {
    degree: 'Sarjana Sistem Informasi (S.Kom)',
    dateRange: 'Lulus',
    program: 'Sistem Informasi, Institut Teknologi Kalimantan (ITK)',
    description:
      'Berfokus pada pemrograman web, desain antarmuka (UI/UX), visualisasi data, dan analisis proses bisnis.',
    details: [
      { label: 'Institusi', value: 'Institut Teknologi Kalimantan' },
      { label: 'Konsentrasi', value: 'Pengembangan Web & Desain UI/UX' },
    ],
  },

  certifications: [
    {
      title: 'Peningkatan Kompetensi dan Literasi Digital Mahasiswa Melalui AI',
      issuer: 'Generation Girl',
      date: 'Apr 2026',
      description: 'Pelatihan 12 sampai 16 April 2026. ID kredensial YGMB/CERT/2026/4/0400.',
    },
    {
      title: 'Workshop Keprofesian (WORKER) – Starting Your Web Development Journey with Laravel',
      issuer: 'HMSI Institut Teknologi Kalimantan',
      date: 'Mar 2025',
      description: 'Workshop 15 sampai 16 Maret 2025 di Institut Teknologi Kalimantan. ID kredensial 077/SFT-Pst/KESMA/ISTANAVA/HMSI/IV/2025.',
    },
    {
      title: 'Edukasi dan Pelatihan Kreatif Sistem Informasi (EKSPRESI) – From Idea to Reality: Transforming Ideas into Visual with Figma',
      issuer: 'HMSI Institut Teknologi Kalimantan',
      date: 'Okt 2024',
      description: 'Pelatihan perancangan UI/UX dan prototyping menggunakan Figma.',
    },
  ],

  experience: [
    {
      dateRange: 'Jan 2025 – Feb 2025',
      role: 'Magang, Divisi Perencanaan Program dan Keuangan',
      company: 'Dinas Tenaga Kerja dan Transmigrasi Kabupaten Penajam Paser Utara',
      description:
        'Menangani administrasi dan pengolahan data: pengelolaan dokumen, Laporan Penutupan Kas, Laporan Rencana Kerja, Laporan LKIP, dan dokumen OPD, serta membantu perbaikan website SIAP GERAK. Proyek khusus: "Redesign Website Profile pada Dinas Tenaga Kerja dan Transmigrasi Kabupaten Penajam Paser Utara Menggunakan Metode Design Thinking", dari prototipe, diskusi, dan evaluasi sampai presentasi.',
      techStack: ['Desain UI/UX', 'Design Thinking', 'Pengembangan Web', 'Figma'],
    },
    {
      dateRange: 'Jan 2024 – Agu 2024',
      role: 'Sekretaris, Divisi Sponsorship',
      company: 'INSPACE ITK 2024',
      description:
        'Mengelola surat-menyurat, menyusun proposal kemitraan sponsor, mendokumentasikan kegiatan, dan menjaga komunikasi dengan sponsor eksternal.',
      techStack: ['Administrasi', 'Koordinasi Sponsorship', 'Dokumentasi'],
    },
    {
      dateRange: 'Mar 2023 – Okt 2023',
      role: 'Staf Kepanitiaan, Divisi Sponsorship',
      company: 'INSPACE ITK 2023',
      description:
        'Mendukung divisi sponsorship: menjalin relasi kemitraan, menyusun dan mengirim proposal kerja sama, mengurus tugas administratif, dan menyiapkan teknis acara.',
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
