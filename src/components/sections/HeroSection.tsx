import Link from "next/link";
import { ArrowRight, Camera, Shield } from "lucide-react";
import { siteConfig } from "@/data/site";

/**
 * Primary Hero Section featuring the black-and-yellow visual identity,
 * official slogan, impact phrase, and an editorial placeholder for NGO photography.
 */
export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative isolate flex min-h-[calc(100svh-4.5rem)] items-center overflow-hidden bg-zinc-950 py-10 sm:min-h-[calc(100svh-5rem)] sm:py-16 lg:py-24"
    >
      {/* Atmospheric background lighting & subtle tatame grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -top-32 left-1/4 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-yellow-400/10 blur-[120px]" />
        <div className="absolute right-0 bottom-0 h-[28rem] w-[28rem] rounded-full bg-yellow-500/8 blur-[130px]" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #facc15 1px, transparent 1px), linear-gradient(to bottom, #facc15 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/30 via-transparent to-zinc-950" />
      </div>

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:gap-12 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column: Slogan, Phrase, and Identity */}
        <div className="flex flex-col items-start lg:col-span-7">
          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-yellow-400/30 bg-yellow-400/10 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-yellow-300 uppercase sm:gap-2.5 sm:px-4 sm:text-xs sm:tracking-[0.18em]">
            <Shield className="h-3.5 w-3.5 shrink-0 text-yellow-400" aria-hidden="true" />
            <span className="truncate">{siteConfig.name}</span>
          </div>

          <h1 className="font-display mt-5 text-[2.65rem] leading-[0.95] font-extrabold tracking-tight text-white uppercase sm:mt-6 sm:text-6xl lg:text-7xl xl:text-[5.25rem]">
            UM TIME.{" "}
            <span className="block text-yellow-400 sm:inline">
              UMA FAMÍLIA.
            </span>
          </h1>

          <blockquote className="mt-5 border-l-4 border-yellow-400 pl-4 sm:mt-7 sm:pl-6">
            <p className="text-lg leading-snug font-semibold text-zinc-100 sm:text-2xl lg:text-[1.65rem]">
              &ldquo;{siteConfig.heroPhrase}&rdquo;
            </p>
          </blockquote>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-400 sm:mt-5 sm:text-lg">
            {siteConfig.heroDescription}
          </p>

          <div className="mt-7 flex w-full flex-col gap-3 sm:mt-9 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <Link
              href="#sobre"
              className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-md bg-yellow-400 px-6 py-3.5 text-sm font-bold tracking-wider text-zinc-950 uppercase shadow-lg shadow-yellow-400/15 transition-all hover:bg-yellow-300 focus:ring-2 focus:ring-yellow-400 focus:ring-offset-2 focus:ring-offset-zinc-950 focus:outline-none sm:w-auto"
            >
              <span>Conheça Nosso Projeto</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>

            <Link
              href="#contato"
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-md border border-zinc-700 bg-zinc-900/70 px-6 py-3.5 text-sm font-semibold tracking-wider text-zinc-100 uppercase transition-colors hover:border-yellow-400/60 hover:text-yellow-400 sm:w-auto"
            >
              Quero Apoiar
            </Link>
          </div>
        </div>

        {/* Right Column: Visually Elegant Placeholder for NGO Impact Photograph */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-sm sm:max-w-md lg:max-w-none">
            {/* Decorative offset gold frame */}
            <div
              aria-hidden="true"
              className="absolute -right-2 -bottom-2 h-full w-full rounded-2xl border border-yellow-400/35 bg-yellow-400/[0.03] sm:-right-3 sm:-bottom-3"
            />

            {/* Main Photo Frame */}
            <div
              role="img"
              aria-label="Espaço reservado para fotografia oficial de impacto do Projeto Social Sylvio Silva"
              className="relative aspect-[4/4.5] w-full overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 shadow-2xl sm:aspect-[4/5]"
            >
              {/* Layered dark editorial gradient & subtle diagonal light */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(250,204,21,0.18),transparent_55%),linear-gradient(160deg,#18181b_0%,#09090b_65%,#050507_100%)]"
              />

              {/* Subtle tatame mat texture */}
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(45deg, rgba(250,204,21,0.12) 0px, rgba(250,204,21,0.12) 1px, transparent 1px, transparent 24px)",
                }}
              />

              {/* Corner accent brackets */}
              <span
                aria-hidden="true"
                className="absolute top-4 left-4 h-6 w-6 border-t-2 border-l-2 border-yellow-400/70"
              />
              <span
                aria-hidden="true"
                className="absolute top-4 right-4 h-6 w-6 border-t-2 border-r-2 border-yellow-400/70"
              />

              {/* Center Placeholder Visual */}
              <div className="relative flex h-full flex-col items-center justify-center p-8 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-yellow-400/40 bg-zinc-950/80 text-yellow-400 shadow-lg shadow-yellow-400/10">
                  <Camera className="h-7 w-7" aria-hidden="true" />
                </div>

                <p className="font-display mt-5 text-lg font-bold tracking-wider text-white uppercase">
                  Fotografia de Impacto
                </p>
                <p className="mt-2 max-w-[26ch] text-sm leading-relaxed text-zinc-400">
                  Espaço reservado para imagem oficial dos alunos e treinos no tatame.
                </p>

                <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-yellow-400/25 bg-zinc-950/75 px-3.5 py-1 text-[11px] font-medium tracking-widest text-yellow-300 uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-yellow-400" />
                  Aguardando acervo oficial
                </span>
              </div>

              {/* Bottom editorial caption bar */}
              <div className="absolute inset-x-0 bottom-0 border-t border-yellow-400/20 bg-zinc-950/85 px-5 py-4 backdrop-blur-sm">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold tracking-widest text-yellow-400 uppercase">
                      Brazilian Jiu-Jitsu
                    </p>
                    <p className="mt-0.5 text-xs text-zinc-400">
                      Disciplina • Respeito • Superação
                    </p>
                  </div>
                  <div className="flex h-8 w-8 items-center justify-center rounded border border-yellow-400/30 bg-yellow-400/10 text-xs font-extrabold text-yellow-400">
                    SS
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
