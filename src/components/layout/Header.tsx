"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/data/site";
import { BrandLogo } from "@/components/ui/BrandLogo";

/**
 * Responsive site header with official logo slot, desktop navigation, and mobile drawer.
 */
export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMenu = () => setMobileMenuOpen(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-yellow-400/15 bg-zinc-950/90 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:h-20 sm:px-6 lg:px-8">
        <BrandLogo />

        {/* Desktop Navigation */}
        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-4 lg:gap-7 md:flex"
        >
          <ul className="flex items-center gap-4 lg:gap-6">
            {siteConfig.navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-xs font-medium tracking-wide whitespace-nowrap text-zinc-300 transition-colors hover:text-yellow-400 focus:text-yellow-400 focus:outline-none lg:text-sm"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <Link
            href={siteConfig.ctaHref}
            className="inline-flex shrink-0 items-center justify-center rounded-md bg-yellow-400 px-4 py-2.5 text-xs font-bold tracking-wider whitespace-nowrap text-zinc-950 uppercase transition-all hover:bg-yellow-300 focus:ring-2 focus:ring-yellow-400 focus:ring-offset-2 focus:ring-offset-zinc-950 focus:outline-none lg:px-5 lg:text-sm"
          >
            {siteConfig.ctaLabel}
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-zinc-800 bg-zinc-900/80 text-zinc-200 transition-colors hover:border-yellow-400/50 hover:text-yellow-400 focus:ring-2 focus:ring-yellow-400 focus:outline-none md:hidden"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-zinc-800/80 bg-zinc-950/98 px-4 pt-3 pb-6 shadow-2xl md:hidden"
        >
          <nav aria-label="Navegação móvel" className="flex flex-col gap-1">
            {siteConfig.navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="flex min-h-[44px] items-center rounded-md px-3 py-2.5 text-base font-medium text-zinc-200 transition-colors hover:bg-zinc-900 hover:text-yellow-400"
              >
                {item.label}
              </Link>
            ))}

            <Link
              href={siteConfig.ctaHref}
              onClick={closeMenu}
              className="mt-3 inline-flex min-h-[44px] items-center justify-center rounded-md bg-yellow-400 px-5 py-3 text-sm font-bold tracking-wide text-zinc-950 uppercase transition-colors hover:bg-yellow-300"
            >
              {siteConfig.ctaLabel}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
