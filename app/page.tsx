import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { OriginSection } from "@/components/origin-section";
import { ProjectsSection } from "@/components/projects-section";
import { StackSection } from "@/components/stack-section";
import { ContactFooter } from "@/components/contact-footer";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0a0a0c] text-[#f8fafc]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-[#06b6d4] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0a0a0c]"
      >
        Lewati ke konten utama
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <HeroSection />
        <OriginSection />
        <ProjectsSection />
        <StackSection />
      </main>

      <ContactFooter />
    </div>
  );
}
