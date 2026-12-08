import { ExternalLink, Mail, MapPin, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";

/**
 * Contact section (#contato) highlighting WhatsApp as the primary channel,
 * alongside email, Instagram, and the physical address with a Google Maps link.
 */
export function ContactSection() {
  const { contact } = siteConfig;

  return (
    <section
      id="contato"
      className="scroll-mt-20 border-t border-zinc-800/80 bg-zinc-950 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-yellow-400/30 bg-yellow-400/10 px-3.5 py-1 text-xs font-semibold tracking-[0.16em] text-yellow-300 uppercase">
            <MessageCircle className="h-3.5 w-3.5 text-yellow-400" aria-hidden="true" />
            {contact.eyebrow}
          </span>

          <h2 className="font-display mt-5 text-4xl leading-[0.98] font-extrabold tracking-tight text-white uppercase sm:text-5xl">
            {contact.title}
          </h2>

          <p className="mt-4 text-base leading-relaxed text-zinc-300 sm:text-lg">
            {contact.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:mt-12 lg:grid-cols-12">
          {/* Primary Channel: WhatsApp */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-yellow-400/40 bg-zinc-900/75 p-6 shadow-xl sm:p-8 lg:col-span-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -right-16 h-44 w-44 rounded-full bg-yellow-400/15 blur-3xl"
            />

            <div className="relative">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-400 text-zinc-950">
                <MessageCircle className="h-6 w-6" aria-hidden="true" />
              </div>

              <p className="mt-5 text-xs font-bold tracking-[0.18em] text-yellow-400 uppercase">
                {contact.whatsapp.label}
              </p>

              <p className="font-display mt-2 text-3xl font-extrabold tracking-wide text-white sm:text-4xl">
                {contact.whatsapp.display}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                {contact.whatsapp.note}
              </p>
            </div>

            <a
              href={contact.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              className="relative mt-8 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-yellow-400 px-5 py-3.5 text-sm font-bold tracking-wider text-zinc-950 uppercase transition-all hover:bg-yellow-300 focus:ring-2 focus:ring-yellow-400 focus:ring-offset-2 focus:ring-offset-zinc-950 focus:outline-none"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Chamar no WhatsApp</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Secondary Channels + Address */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {/* E-mail */}
            <a
              href={contact.email.href}
              className="group flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/45 p-6 transition-colors hover:border-yellow-400/45"
            >
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-yellow-400/30 bg-yellow-400/10 text-yellow-400 transition-colors group-hover:bg-yellow-400 group-hover:text-zinc-950">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>

                <p className="mt-4 text-xs font-bold tracking-[0.16em] text-zinc-400 uppercase">
                  {contact.email.label}
                </p>

                <p className="mt-2 text-base font-semibold break-all text-white group-hover:text-yellow-300">
                  {contact.email.display}
                </p>
              </div>

              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-yellow-400 uppercase">
                Enviar e-mail
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>

            {/* Instagram */}
            <a
              href={contact.instagram.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/45 p-6 transition-colors hover:border-yellow-400/45"
            >
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-yellow-400/30 bg-yellow-400/10 text-yellow-400 transition-colors group-hover:bg-yellow-400 group-hover:text-zinc-950">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                    aria-hidden="true"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </div>

                <p className="mt-4 text-xs font-bold tracking-[0.16em] text-zinc-400 uppercase">
                  {contact.instagram.label}
                </p>

                <p className="mt-2 text-base font-semibold text-white group-hover:text-yellow-300">
                  {contact.instagram.handle}
                </p>
              </div>

              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-yellow-400 uppercase">
                Seguir no Instagram
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>

            {/* Address + Google Maps Button */}
            <div className="flex flex-col justify-between gap-5 rounded-2xl border border-zinc-800 bg-zinc-900/45 p-6 sm:col-span-2 sm:flex-row sm:items-center">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-yellow-400/30 bg-yellow-400/10 text-yellow-400">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>

                <div>
                  <p className="text-xs font-bold tracking-[0.16em] text-zinc-400 uppercase">
                    {contact.address.label}
                  </p>
                  <p className="mt-1.5 text-base font-semibold text-white">
                    {contact.address.street}
                  </p>
                  <p className="text-sm text-zinc-400">
                    {contact.address.neighborhoodCity}
                  </p>
                </div>
              </div>

              <a
                href={contact.address.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-md border border-yellow-400/40 bg-yellow-400/10 px-4 py-2.5 text-xs font-bold tracking-wider text-yellow-300 uppercase transition-colors hover:bg-yellow-400 hover:text-zinc-950"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>{contact.address.mapsLabel}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
