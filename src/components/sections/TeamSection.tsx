import { Camera, Shield, UserCheck } from "lucide-react";
import { siteConfig } from "@/data/site";

/**
 * Team section (#equipe) featuring project leader Silvio José da Silva
 * and reserved slots for additional instructors upon confirmation.
 */
export function TeamSection() {
  const { team } = siteConfig;

  return (
    <section
      id="equipe"
      className="scroll-mt-20 border-t border-zinc-800/80 bg-zinc-950 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-yellow-400/30 bg-yellow-400/10 px-3.5 py-1 text-xs font-semibold tracking-[0.16em] text-yellow-300 uppercase">
            <Shield className="h-3.5 w-3.5 text-yellow-400" aria-hidden="true" />
            {team.eyebrow}
          </span>

          <h2 className="font-display mt-5 text-4xl leading-[0.98] font-extrabold tracking-tight text-white uppercase sm:text-5xl">
            {team.title}
          </h2>

          <p className="mt-4 text-base leading-relaxed text-zinc-300 sm:text-lg">
            {team.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
          {team.members.map((member) => (
            <article
              key={member.id}
              className={`flex flex-col overflow-hidden rounded-2xl border bg-zinc-900/60 transition-colors ${
                member.isPlaceholder
                  ? "border-dashed border-zinc-800 hover:border-yellow-400/35"
                  : "border-yellow-400/35 shadow-lg shadow-yellow-400/5"
              }`}
            >
              {/* Editorial Photo Placeholder Frame (Hero style) */}
              <div
                role="img"
                aria-label={`${member.name} — ${member.photoLabel}`}
                className="relative aspect-[4/3] w-full overflow-hidden border-b border-zinc-800 bg-zinc-950"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(250,204,21,0.14),transparent_60%),linear-gradient(160deg,#18181b_0%,#09090b_70%)]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-15"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(45deg, rgba(250,204,21,0.12) 0px, rgba(250,204,21,0.12) 1px, transparent 1px, transparent 22px)",
                  }}
                />

                <div className="relative flex h-full flex-col items-center justify-center p-6 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-yellow-400/35 bg-zinc-900/90 text-yellow-400">
                    {member.isPlaceholder ? (
                      <Camera className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <UserCheck className="h-5 w-5" aria-hidden="true" />
                    )}
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-yellow-400/20 bg-zinc-950/80 px-3 py-1 text-[11px] font-medium tracking-wider text-zinc-300 uppercase">
                    {member.photoLabel}
                  </span>
                </div>
              </div>

              {/* Member Info */}
              <div className="flex flex-1 flex-col p-6">
                <span className="text-xs font-bold tracking-[0.16em] text-yellow-400 uppercase">
                  {member.role}
                </span>

                <h3 className="font-display mt-2 text-2xl font-bold tracking-wide text-white uppercase">
                  {member.name}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {member.bio}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
