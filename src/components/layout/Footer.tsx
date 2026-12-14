import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/site";

/**
 * Institutional footer displaying the official logo, slogan, quick anchor links,
 * CNPJ, and copyright information.
 */
export function Footer() {
  const { footer } = siteConfig;

  return (
    <footer className="border-t border-yellow-400/15 bg-zinc-950 py-12 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          {/* Official Brand + Slogan */}
          <div className="flex items-center gap-4">
            <Image
              src="/images/logo-sylvio-silva.png"
              alt="Logo Projeto Social Sylvio Silva Brazilian Jiu-Jitsu"
              width={52}
              height={52}
              unoptimized
              className="h-13 w-13 shrink-0 rounded-full object-contain"
            />

            <div>
              <p className="font-display text-xl font-extrabold tracking-wider text-white uppercase">
                {siteConfig.name}
              </p>
              <p className="mt-0.5 text-xs font-bold tracking-[0.2em] text-yellow-400 uppercase">
                {siteConfig.slogan}
              </p>
            </div>
          </div>

          {/* Quick Anchor Navigation */}
          <nav aria-label="Links rápidos do rodapé">
            <ul className="flex flex-wrap gap-x-6 gap-y-2.5">
              {footer.quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-xs font-medium tracking-wide text-zinc-400 transition-colors hover:text-yellow-400 sm:text-sm"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Institutional Info & Copyright */}
        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-zinc-800/80 pt-6 text-xs text-zinc-400 sm:flex-row sm:items-center">
          <p>
            {footer.institutionalLine} •{" "}
            <span className="font-medium text-zinc-300">{footer.cnpj}</span>
          </p>

          <p>
            © 2026 {siteConfig.name}. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}

