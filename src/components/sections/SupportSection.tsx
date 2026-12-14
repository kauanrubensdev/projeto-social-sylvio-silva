import type { ComponentType } from "react";
import {
  Building2,
  HandHelping,
  HeartHandshake,
  MessageCircle,
  Shirt,
  Users,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import type { SupportWayItem } from "@/types/navigation";

const iconMap: Record<
  SupportWayItem["iconName"],
  ComponentType<{ className?: string }>
> = {
  "heart-handshake": HeartHandshake,
  shirt: Shirt,
  "building-2": Building2,
  "hand-helping": HandHelping,
};

/**
 * Support and Enrollment section (#apoiar) presenting clear paths for
 * families seeking enrollment and for supporters, companies, and volunteers.
 */
export function SupportSection() {
  const { support } = siteConfig;

  return (
    <section
      id="apoiar"
      className="scroll-mt-20 border-t border-zinc-800/80 bg-zinc-900/35 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-yellow-400/30 bg-yellow-400/10 px-3.5 py-1 text-xs font-semibold tracking-[0.16em] text-yellow-300 uppercase">
            <Users className="h-3.5 w-3.5 text-yellow-400" aria-hidden="true" />
            {support.eyebrow}
          </span>

          <h2 className="font-display mt-5 text-4xl leading-[0.98] font-extrabold tracking-tight text-white uppercase sm:text-5xl">
            Faça parte{" "}
            <span className="text-yellow-400">dessa família.</span>
          </h2>

          <p className="mt-4 text-base leading-relaxed text-zinc-300 sm:text-lg">
            {support.subtitle}
          </p>
        </div>

        {/* Two Complementary Paths */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:mt-12 lg:grid-cols-12">
          {/* Block A: For Families (Enrollments) */}
          <div className="flex flex-col justify-between rounded-2xl border border-yellow-400/30 bg-zinc-950/90 p-6 shadow-xl sm:p-8 lg:col-span-5">
            <div>
              <span className="inline-block rounded-full border border-yellow-400/30 bg-yellow-400/10 px-3 py-1 text-[11px] font-bold tracking-[0.16em] text-yellow-300 uppercase">
                {support.familiesCard.badge}
              </span>

              <h3 className="font-display mt-5 text-2xl leading-tight font-bold tracking-wide text-white uppercase sm:text-3xl">
                {support.familiesCard.title}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                {support.familiesCard.description}
              </p>

              <div className="mt-6 rounded-xl border border-zinc-800 bg-zinc-900/70 p-4">
                <p className="text-sm leading-relaxed text-zinc-300">
                  {support.familiesCard.notice}
                </p>
              </div>
            </div>

            <a
              href={support.familiesCard.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-md bg-yellow-400 px-5 py-3.5 text-center text-xs font-bold tracking-wider text-zinc-950 uppercase shadow-lg shadow-yellow-400/15 transition-all hover:bg-yellow-300 focus:ring-2 focus:ring-yellow-400 focus:ring-offset-2 focus:ring-offset-zinc-950 focus:outline-none sm:text-sm"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{support.familiesCard.ctaLabel}</span>
            </a>
          </div>

          {/* Block B: For Supporters, Companies, and Volunteers */}
          <div className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-950/90 p-6 sm:p-8 lg:col-span-7">
            <div>
              <span className="inline-block rounded-full border border-zinc-700 bg-zinc-900 px-3 py-1 text-[11px] font-bold tracking-[0.16em] text-yellow-400 uppercase">
                {support.supportersCard.badge}
              </span>

              <h3 className="font-display mt-5 text-2xl leading-tight font-bold tracking-wide text-white uppercase sm:text-3xl">
                {support.supportersCard.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                {support.supportersCard.description}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {support.supportersCard.ways.map((way) => {
                  const Icon = iconMap[way.iconName];

                  return (
                    <article
                      key={way.id}
                      className="group rounded-xl border border-zinc-800/90 bg-zinc-900/55 p-4 transition-colors hover:border-yellow-400/40"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-yellow-400/30 bg-yellow-400/10 text-yellow-400 transition-colors group-hover:bg-yellow-400 group-hover:text-zinc-950">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>

                      <h4 className="font-display mt-3.5 text-lg font-bold tracking-wide text-white uppercase">
                        {way.title}
                      </h4>

                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                        {way.description}
                      </p>
                    </article>
                  );
                })}
              </div>
            </div>

            <a
              href={support.supportersCard.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-md border border-yellow-400 bg-yellow-400/10 px-5 py-3.5 text-center text-xs font-bold tracking-wider text-yellow-300 uppercase transition-all hover:bg-yellow-400 hover:text-zinc-950 focus:ring-2 focus:ring-yellow-400 focus:ring-offset-2 focus:ring-offset-zinc-950 focus:outline-none sm:text-sm"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{support.supportersCard.ctaLabel}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

