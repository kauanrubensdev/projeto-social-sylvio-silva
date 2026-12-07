import type { ComponentType } from "react";
import {
  Flame,
  HeartHandshake,
  Home,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import type { ValueItem } from "@/types/navigation";

const iconMap: Record<ValueItem["iconName"], ComponentType<{ className?: string }>> = {
  users: Users,
  "shield-check": ShieldCheck,
  "heart-handshake": HeartHandshake,
  sparkles: Sparkles,
  flame: Flame,
  home: Home,
};

/**
 * Values section (#alem-do-tatame) presenting the official "Muito além do tatame."
 * concept and the six core pillars of the project.
 */
export function BeyondMatSection() {
  const { beyondMat } = siteConfig;

  return (
    <section
      id="alem-do-tatame"
      className="scroll-mt-20 border-t border-zinc-800/80 bg-zinc-900/35 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-yellow-400/30 bg-yellow-400/10 px-3.5 py-1 text-xs font-semibold tracking-[0.16em] text-yellow-300 uppercase">
            {beyondMat.eyebrow}
          </span>

          <h2 className="font-display mt-5 text-4xl leading-[0.98] font-extrabold tracking-tight text-white uppercase sm:text-5xl lg:text-6xl">
            Muito além{" "}
            <span className="text-yellow-400">do tatame.</span>
          </h2>

          <p className="mt-4 text-base leading-relaxed text-zinc-300 sm:text-lg">
            {beyondMat.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {beyondMat.values.map((value) => {
            const Icon = iconMap[value.iconName];

            return (
              <article
                key={value.id}
                className="group flex flex-col rounded-2xl border border-zinc-800/90 bg-zinc-950/90 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-yellow-400/45"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-yellow-400/30 bg-yellow-400/10 text-yellow-400 transition-colors group-hover:bg-yellow-400 group-hover:text-zinc-950">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>

                <h3 className="font-display mt-5 text-2xl font-bold tracking-wide text-white uppercase">
                  {value.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400 sm:text-base">
                  {value.description}
                </p>
              </article>
            );
          })}
        </div>

        <div className="mt-10 rounded-xl border border-yellow-400/20 bg-zinc-950/80 px-6 py-5 sm:mt-12">
          <p className="text-center text-sm font-semibold tracking-wide text-zinc-200 sm:text-base">
            <span className="text-yellow-400">•</span> {beyondMat.closingStatement}{" "}
            <span className="text-yellow-400">•</span>
          </p>
        </div>
      </div>
    </section>
  );
}
