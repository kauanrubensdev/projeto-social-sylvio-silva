import Link from "next/link";
import { ImageIcon } from "lucide-react";
import { siteConfig } from "@/data/site";

interface BrandLogoProps {
  className?: string;
}

/**
 * Official logo placeholder for Projeto Social Sylvio Silva.
 * Replace the reserved slot with the official logo file once provided in /public.
 */
export function BrandLogo({ className = "" }: BrandLogoProps) {
  return (
    <Link
      href="#inicio"
      className={`group inline-flex min-w-0 items-center gap-2.5 focus:outline-none sm:gap-3 ${className}`}
      aria-label={`${siteConfig.name} — Ir para o início`}
    >
      <span
        className="flex h-10 w-10 shrink-0 flex-col items-center justify-center rounded-lg border border-dashed border-yellow-400/50 bg-zinc-900/90 text-yellow-400 transition-colors group-hover:border-yellow-400 sm:h-11 sm:w-11"
        title="Espaço reservado para a logo oficial"
      >
        <ImageIcon className="h-4 w-4 sm:h-4.5 sm:w-4.5" aria-hidden="true" />
        <span className="mt-0.5 text-[7px] font-bold tracking-wider uppercase">
          Logo
        </span>
      </span>

      <span className="flex min-w-0 flex-col leading-none">
        <span className="font-display truncate text-base font-extrabold tracking-wider text-white uppercase sm:text-xl">
          Sylvio <span className="text-yellow-400">Silva</span>
        </span>
        <span className="mt-0.5 truncate text-[9px] font-semibold tracking-[0.16em] text-zinc-400 uppercase sm:text-[10px] sm:tracking-[0.2em]">
          {siteConfig.subtitle}
        </span>
      </span>
    </Link>
  );
}
