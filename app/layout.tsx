import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const SITE_TITLE =
  "Fathan Raditya Pratama — Solo Builder & Full-Stack Web Developer";
const SITE_DESCRIPTION =
  "Portofolio pribadi Fathan Raditya Pratama (deks871), siswa SMAN 5 Kota Madiun (Kelas XII-G). Membangun 7 produk web full-stack dan AI aktif dengan Next.js, TypeScript, Supabase, dan Gemini API.";

export const metadata: Metadata = {
  title: {
    default: SITE_TITLE,
    template: "%s | Fathan Raditya Pratama",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Fathan Raditya Pratama",
    "deks871",
    "Full-Stack Web Developer",
    "Solo Builder",
    "Next.js",
    "TypeScript",
    "Supabase",
    "Gemini AI",
    "Sona AI",
    "KamarKita",
    "Trade Academy Hub",
    "RuangTugas",
    "Cekdulu.id",
    "Void Survivor",
    "SMAN 5 Kota Madiun",
  ],
  authors: [
    {
      name: "Fathan Raditya Pratama",
      url: "https://github.com/deks871",
    },
  ],
  creator: "Fathan Raditya Pratama",
  publisher: "Fathan Raditya Pratama",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "fathan. — Fathan Raditya Pratama",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0C",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable} dark h-full`}
    >
      <body className="min-h-full bg-[#0a0a0c] font-sans text-[#f8fafc] antialiased">
        {children}
      </body>
    </html>
  );
}
