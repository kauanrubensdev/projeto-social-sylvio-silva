import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/data/site";

interface BrandLogoProps {
  className?: string;
}

/**
 * Official circular brand logo and wordmark for Projeto Social Sylvio Silva.
 */
export function BrandLogo({ className = "" }: BrandLogoProps) {
  return (
    <Link
      href="#inicio"
      className={`group inline-flex min-w-0 items-center gap-2.5 focus:outline-none sm:gap-3 ${className}`}
      aria-label={`${siteConfig.name} — Ir para o início`}
    >
      <Image
        src="/images/logo-sylvio-silva.png"
        alt="Logo Projeto Social Sylvio Silva Brazilian Jiu-Jitsu"
        width={48}
        height={48}
        priority
        unoptimized
        className="h-11 w-11 shrink-0 rounded-full object-contain transition-transform duration-200 group-hover:scale-105 sm:h-12 sm:w-12"
      />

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
