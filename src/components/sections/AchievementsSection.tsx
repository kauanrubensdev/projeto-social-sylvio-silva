import type { ComponentType } from "react";
import { Award, CalendarClock, ShieldCheck, Trophy, Users } from "lucide-react";
import { siteConfig } from "@/data/site";
import type { AchievementPillar } from "@/types/navigation";

const iconMap: Record<
  AchievementPillar["iconName"],
  ComponentType<{ className?: string }>
> = {
  trophy: Trophy,
  "shield-check": ShieldCheck,
  award: Award,
  users: Users,
};

/**
 * Achievements and Competitions section (#conquistas) highlighting the formative role
 * of competitions and providing a structured mural for confirmed official results.
 */
export function AchievementsSection() {
  const { achievements } = siteConfig;

  return (
    <section
      id="conquistas"
      className="scroll-mt-20 border-t border-zinc-800/80 bg-zinc-900/35 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-yellow-400/30 bg-yellow-400/10 px-3.5 py-1 text-xs font-semibold tracking-[0.16em] text-yellow-300 uppercase">
            <Trophy className="h-3.5 w-3.5 text-yellow-400" aria-hidden="true" />
            {achievements.eyebrow}
          </span>

          <h2 className="font-display mt-5 text-4xl leading-[0.98] font-extrabold tracking-tight text-white uppercase sm:text-5xl">
            Conquistas e{" "}
            <span className="text-yellow-400">Competições</span>
          </h2>

          <p className="mt-4 text-base leading-relaxed text-zinc-300 sm:text-lg">
            {achievements.subtitle}
          </p>
        </div>

        {/* Competition Formation Pillars */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.pillars.map((pillar) => {
            const Icon = iconMap[pillar.iconName];

            return (
              <article
                key={pillar.id}
                className="group rounded-2xl border border-zinc-800/90 bg-zinc-950/90 p-6 transition-colors hover:border-yellow-400/40"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-yellow-400/30 bg-yellow-400/10 text-yellow-400 transition-colors group-hover:bg-yellow-400 group-hover:text-zinc-950">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>

                <h3 className="font-display mt-5 text-xl font-bold tracking-wide text-white uppercase">
                  {pillar.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {pillar.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* Official Milestones Mural (Prepared for confirmed data) */}
        <div className="mt-10 rounded-2xl border border-zinc-800 bg-zinc-950/85 p-6 sm:mt-12 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-zinc-800/90 pb-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-yellow-400 uppercase">
                <CalendarClock className="h-4 w-4" aria-hidden="true" />
                <span>{achievements.recordsHeader.badge}</span>
              </div>

              <h3 className="font-display mt-3 text-2xl font-bold tracking-wide text-white uppercase sm:text-3xl">
                {achievements.recordsHeader.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-zinc-400 sm:text-base">
                {achievements.recordsHeader.description}
              </p>
            </div>

            <span className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-dashed border-yellow-400/35 bg-yellow-400/5 px-3.5 py-1.5 text-[11px] font-semibold tracking-widest text-yellow-300 uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-yellow-400" />
              Registros em validação
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
            {achievements.milestoneSlots.map((slot) => (
              <div
                key={slot.id}
                className="rounded-xl border border-dashed border-zinc-800 bg-zinc-900/45 p-5"
              >
                <span className="inline-block rounded border border-yellow-400/25 bg-yellow-400/10 px-2.5 py-0.5 text-[10px] font-bold tracking-widest text-yellow-300 uppercase">
                  {slot.tag}
                </span>

                <h4 className="font-display mt-3 text-xl font-bold tracking-wide text-white uppercase">
                  {slot.title}
                </h4>

                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {slot.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
