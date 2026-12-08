import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { MissionHistorySection } from "@/components/sections/MissionHistorySection";
import { BeyondMatSection } from "@/components/sections/BeyondMatSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { AchievementsSection } from "@/components/sections/AchievementsSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { SupportSection } from "@/components/sections/SupportSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-950">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <MissionHistorySection />
        <BeyondMatSection />
        <TeamSection />
        <AchievementsSection />
        <GallerySection />
        <SupportSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
