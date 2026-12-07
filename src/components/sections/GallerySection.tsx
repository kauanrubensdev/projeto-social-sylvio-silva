"use client";

import { useState } from "react";
import { Camera, Images } from "lucide-react";
import { siteConfig } from "@/data/site";
import type { GalleryCategoryId } from "@/types/navigation";

/**
 * Categorized photo gallery section (#galeria) with interactive tab filters
 * for Treinamentos, Nossa Equipe, and Competições e Conquistas.
 */
export function GallerySection() {
  const { gallery } = siteConfig;
  const [activeCategoryId, setActiveCategoryId] = useState<GalleryCategoryId>(
    gallery.categories[0].id
  );

  const activeCategory =
    gallery.categories.find((cat) => cat.id === activeCategoryId) ??
    gallery.categories[0];

  return (
    <section
      id="galeria"
      className="scroll-mt-20 border-t border-zinc-800/80 bg-zinc-950 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Category Tabs */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-yellow-400/30 bg-yellow-400/10 px-3.5 py-1 text-xs font-semibold tracking-[0.16em] text-yellow-300 uppercase">
              <Images className="h-3.5 w-3.5 text-yellow-400" aria-hidden="true" />
              {gallery.eyebrow}
            </span>

            <h2 className="font-display mt-5 text-4xl leading-[0.98] font-extrabold tracking-tight text-white uppercase sm:text-5xl">
              {gallery.title}
            </h2>

            <p className="mt-4 text-base leading-relaxed text-zinc-300 sm:text-lg">
              {gallery.subtitle}
            </p>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Categorias da galeria de fotos"
            className="flex flex-wrap gap-2 rounded-xl border border-zinc-800 bg-zinc-900/70 p-1.5"
          >
            {gallery.categories.map((category) => {
              const isSelected = category.id === activeCategory.id;

              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  id={`tab-${category.id}`}
                  aria-selected={isSelected}
                  aria-controls={`panel-${category.id}`}
                  onClick={() => setActiveCategoryId(category.id)}
                  className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-bold tracking-wider uppercase transition-all focus:ring-2 focus:ring-yellow-400 focus:outline-none sm:text-sm ${
                    isSelected
                      ? "bg-yellow-400 text-zinc-950 shadow-sm"
                      : "text-zinc-300 hover:bg-zinc-800/80 hover:text-yellow-400"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Category Panel */}
        <div
          role="tabpanel"
          id={`panel-${activeCategory.id}`}
          aria-labelledby={`tab-${activeCategory.id}`}
          className="mt-8 sm:mt-10"
        >
          <p className="mb-6 border-l-2 border-yellow-400 pl-4 text-sm text-zinc-300 sm:text-base">
            {activeCategory.description}
          </p>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {activeCategory.items.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/50 transition-colors hover:border-yellow-400/40"
              >
                {/* Editorial Photo Placeholder Frame */}
                <div
                  role="img"
                  aria-label={`${item.title} — ${item.aspectLabel}`}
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

                  {/* Corner accent brackets */}
                  <span
                    aria-hidden="true"
                    className="absolute top-3 left-3 h-4 w-4 border-t-2 border-l-2 border-yellow-400/60"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-3 bottom-3 h-4 w-4 border-r-2 border-b-2 border-yellow-400/60"
                  />

                  <div className="relative flex h-full flex-col items-center justify-center p-6 text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-yellow-400/35 bg-zinc-900/90 text-yellow-400 transition-transform duration-200 group-hover:scale-105">
                      <Camera className="h-5 w-5" aria-hidden="true" />
                    </div>

                    <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-yellow-400/20 bg-zinc-950/80 px-3 py-1 text-[10px] font-semibold tracking-widest text-yellow-300 uppercase">
                      {item.aspectLabel}
                    </span>
                  </div>
                </div>

                {/* Caption */}
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-xl font-bold tracking-wide text-white uppercase">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {item.caption}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
