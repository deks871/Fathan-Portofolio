export type ProjectFilterCategory = "All" | "AI & EdTech" | "Web App" | "Game";

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  categoryLabel: string;
  filterCategories: Exclude<ProjectFilterCategory, "All">[];
  flagship?: boolean;
  liveUrl: string;
  repoName: string;
  repoUrl: string;
  description: string;
  stack: string[];
  image: string;
  imageAlt: string;
}

export interface StackRow {
  category: string;
  items: string[];
}

export interface ContactLink {
  label: string;
  handle: string;
  href: string;
  external: boolean;
}

export const PROFILE = {
  fullName: "Fathan Raditya Pratama",
  handle: "deks871",
  role: "Solo Builder & Full-Stack Web Developer",
  summary: "Kelas XII-G, SMAN 5 Kota Madiun · 7 produk web aktif",
  githubUrl: "https://github.com/deks871",
  email: "asepsusah8@gmail.com",
} as const;

export const NAV_ITEMS = [
  { label: "Origin", href: "#origin" },
  { label: "Projects", href: "#projects" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
] as const;

export const ORIGIN_PROJECT = {
  title: "Fathan x Tecno Indonesia",
  description:
    "Landing page produk di kelas 11 yang menjadi titik awal saya masuk ke AI-assisted web development.",
  url: "https://fathan-x-tecno-indonesia-34rh.vercel.app/",
  image: "/image/tecno.png",
  imageAlt: "Screenshot website Fathan x Tecno Indonesia untuk Tecno Camon 50 Pro 5G",
} as const;

export const PROJECT_FILTERS: ProjectFilterCategory[] = [
  "All",
  "AI & EdTech",
  "Web App",
  "Game",
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "sona-ai",
    index: "01",
    title: "Sona AI",
    categoryLabel: "AI & EdTech",
    filterCategories: ["AI & EdTech"],
    flagship: true,
    liveUrl: "https://sona-ai-one.vercel.app",
    repoName: "deks871/sona-ai",
    repoUrl: "https://github.com/deks871/sona-ai",
    description:
      "Platform persiapan UTBK/SNBT dengan chatbot Gemini, tryout berskor IRT, analitik belajar, dan leaderboard nasional.",
    stack: ["Next.js", "TypeScript", "Supabase", "Gemini API", "Tailwind CSS"],
    image: "/image/sona-ai.png",
    imageAlt: "Screenshot landing page Sona AI",
  },
  {
    id: "kamarkita",
    index: "02",
    title: "KamarKita",
    categoryLabel: "Web App",
    filterCategories: ["Web App"],
    liveUrl: "https://kamar-kita.vercel.app",
    repoName: "deks871/KamarKita",
    repoUrl: "https://github.com/deks871/KamarKita",
    description:
      "Manajemen kos berbasis PWA dengan verifikasi pembayaran QRIS/transfer dan notifikasi Web Push.",
    stack: ["Next.js", "Supabase", "PWA", "Web Push", "Tailwind CSS"],
    image: "/image/kamarkita.png",
    imageAlt: "Screenshot dashboard KamarKita",
  },
  {
    id: "trade-academy-hub",
    index: "03",
    title: "Trade Academy Hub",
    categoryLabel: "Web App",
    filterCategories: ["Web App"],
    liveUrl: "https://trade-academy-hub.vercel.app",
    repoName: "deks871/Trade-Academy-Hub",
    repoUrl: "https://github.com/deks871/Trade-Academy-Hub",
    description:
      "Edukasi saham BEI dengan grafik lightweight-charts, paper trading IDR, dan kalkulator trading.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "lightweight-charts"],
    image: "/image/trade-academy-hub.png",
    imageAlt: "Screenshot beranda Trade Academy Hub",
  },
  {
    id: "ruangtugas",
    index: "04",
    title: "RuangTugas",
    categoryLabel: "AI & EdTech",
    filterCategories: ["AI & EdTech"],
    liveUrl: "https://ruang-tugas.vercel.app",
    repoName: "deks871/RuangTugas",
    repoUrl: "https://github.com/deks871/RuangTugas",
    description:
      "LMS ringan untuk guru dan siswa: materi, tugas, kuis berwaktu, dan absensi mobile-friendly.",
    stack: ["React/Next.js", "TypeScript", "Tailwind CSS"],
    image: "/image/ruangtugas.png",
    imageAlt: "Screenshot halaman masuk RuangTugas",
  },
  {
    id: "cekdulu-id",
    index: "05",
    title: "Cekdulu.id",
    categoryLabel: "Web App / AI",
    filterCategories: ["Web App", "AI & EdTech"],
    liveUrl: "https://cekdulu-id.vercel.app",
    repoName: "deks871/cekdulu-id",
    repoUrl: "https://github.com/deks871/cekdulu-id",
    description:
      "Analyzer URL dan forensik pesan untuk mendeteksi phishing, dengan perlindungan SSRF dan Gemini AI.",
    stack: ["Next.js", "TypeScript", "Gemini API", "Security/SSR Guards"],
    image: "/image/cekdulu-id.png",
    imageAlt: "Screenshot landing page Cekdulu.id",
  },
  {
    id: "void-survivor",
    index: "06",
    title: "Void Survivor",
    categoryLabel: "Game",
    filterCategories: ["Game"],
    liveUrl: "https://void-survivor-2d.vercel.app",
    repoName: "deks871/void-survivor",
    repoUrl: "https://github.com/deks871/void-survivor",
    description:
      "Survival shooter 2D retro-cyberpunk di HTML5 Canvas, offline, installable, dengan joystick mobile.",
    stack: ["HTML5 Canvas 2D", "PWA", "TypeScript"],
    image: "/image/void-survivor.png",
    imageAlt: "Screenshot menu utama game Void Survivor",
  },
];

export const STACK_ROWS: StackRow[] = [
  {
    category: "Frontend & UI",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vite"],
  },
  {
    category: "Backend & Infra",
    items: ["Supabase (Auth, RLS, Edge Functions)", "Vercel", "Git/GitHub", "PWA"],
  },
  {
    category: "AI & Eksplorasi",
    items: ["Google AI Studio / Gemini API", "Prompt Engineering", "Arduino (HC-SR04)"],
  },
];

export const CONTACT_LINKS: ContactLink[] = [
  {
    label: "GitHub",
    handle: "github.com/deks871",
    href: "https://github.com/deks871",
    external: true,
  },
  {
    label: "Instagram",
    handle: "@f91_2a",
    href: "https://www.instagram.com/f91_2a/",
    external: true,
  },
  {
    label: "TikTok",
    handle: "@k3_366",
    href: "https://www.tiktok.com/@k3_366?lang=id-ID",
    external: true,
  },
  {
    label: "Email",
    handle: "asepsusah8@gmail.com",
    href: "mailto:asepsusah8@gmail.com",
    external: false,
  },
];
