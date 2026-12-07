import { Header } from "@/components/layout/Header";
import { HeroSection } from "@/components/sections/HeroSection";
import { MissionHistorySection } from "@/components/sections/MissionHistorySection";
import { BeyondMatSection } from "@/components/sections/BeyondMatSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { AchievementsSection } from "@/components/sections/AchievementsSection";
import { GallerySection } from "@/components/sections/GallerySection";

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
      </main>
    </div>
  );
}
