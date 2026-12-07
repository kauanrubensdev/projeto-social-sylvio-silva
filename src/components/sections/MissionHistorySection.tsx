import { BookOpen, Compass, MapPin } from "lucide-react";
import { siteConfig } from "@/data/site";

/**
 * Institutional Mission and History section (#projeto) highlighting the project's
 * purpose in Santa Luzia/MG and a reserved block for the official founding narrative.
 */
export function MissionHistorySection() {
  const { missionHistory } = siteConfig;

  return (
    <section
      id="projeto"
      className="scroll-mt-20 border-t border-zinc-800/80 bg-zinc-950 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Mission & Purpose */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-yellow-400/30 bg-yellow-400/10 px-3.5 py-1 text-xs font-semibold tracking-[0.16em] text-yellow-300 uppercase">
                <Compass className="h-3.5 w-3.5 text-yellow-400" aria-hidden="true" />
                {missionHistory.eyebrow}
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1 text-xs font-medium text-zinc-300">
                <MapPin className="h-3.5 w-3.5 text-yellow-400" aria-hidden="true" />
                {missionHistory.location}
              </span>
            </div>

            <h2 className="font-display mt-5 text-3xl leading-[1.02] font-extrabold tracking-tight text-white uppercase sm:text-5xl">
              {missionHistory.title}
            </h2>

            <p className="mt-5 text-base leading-relaxed text-zinc-300 sm:text-lg">
              {missionHistory.lead}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
              {missionHistory.pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-xl border border-zinc-800/90 bg-zinc-900/50 p-5 transition-colors hover:border-yellow-400/35"
                >
                  <div className="mb-3 h-1 w-8 rounded-full bg-yellow-400" />
                  <h3 className="font-display text-xl font-bold tracking-wide text-white uppercase">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Discreet Official History Placeholder Block */}
          <div className="lg:col-span-5 lg:flex lg:items-center">
            <aside
              aria-label="Nossa História"
              className="relative w-full overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6 shadow-xl sm:p-8"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-16 h-44 w-44 rounded-full bg-yellow-400/10 blur-3xl"
              />

              <div className="relative">
                <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-yellow-400 uppercase">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>{missionHistory.historyBlock.badge}</span>
                </div>

                <h3 className="font-display mt-4 text-2xl leading-tight font-bold text-white uppercase sm:text-3xl">
                  {missionHistory.historyBlock.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                  {missionHistory.historyBlock.description}
                </p>

                <div className="mt-6 rounded-lg border border-dashed border-yellow-400/30 bg-zinc-950/70 px-4 py-3">
                  <p className="text-xs leading-relaxed font-medium text-zinc-400">
                    {missionHistory.historyBlock.statusNote}
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
