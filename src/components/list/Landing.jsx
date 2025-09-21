import React from "react";
import { Link } from "react-router-dom";

export default function HeroTitle({
  title = "Belgium’s Local Fashion Brands",
  subtitle = "An up-to-date summary of the best creatives locally",
  brandCount,           // optional: number (e.g., 42)
  lastUpdatedLabel,     // optional: string (e.g., "Updated weekly")
}) {
  return (
    <section
      className="relative isolate overflow-hidden"
      style={{
        backgroundImage: `
          radial-gradient(1200px 600px at 50% -10%, rgba(255,255,255,0.20), transparent 60%),
          radial-gradient(900px 500px at 85% 120%, rgba(255,255,255,0.16), transparent 55%),
          linear-gradient(180deg, #fff 0%, #fff 100%)
        `,
      }}
    >
      {/* Subtle vignette */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(1200px_300px_at_50%_-40%,rgba(255,255,255,0.12),transparent)]" />

      <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20 text-center">
        {/* Glass card for tighter focus */}
        <div className="mx-auto max-w-4xl">
          {/* Title */}
          <h1
            className="text-zinc-900 tracking-tight !leading-tight font-semibold text-4xl md:text-7xl uppercase drop-shadow-sm">
            {title}
          </h1>

          {/* Subtitle */}
          <p
            className="mx-auto mt-5 max-w-2xl text-neutral-600 text-pretty">
            {subtitle}
          </p>

          {/* Optional chips */}
          {(brandCount || lastUpdatedLabel) && (
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
              {typeof brandCount === "number" && (
                <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-white/90">
                  {brandCount.toLocaleString()} brands
                </span>
              )}
              {lastUpdatedLabel && (
                <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-white/90">
                  {lastUpdatedLabel}
                </span>
              )}
            </div>
          )}

          {/* CTAs (optional, keep or remove) */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#list"
              className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-orange-500 to-amber-400 px-8 py-3.5 w-full md:max-w-[10.5rem] text-sm font-medium text-white shadow-md transition hover:opacity-95 active:scale-[0.99]"
            >
              Explore the List
            </a>
            <Link
              to="/map"
              className="inline-flex items-center justify-center rounded-lg border border-black/15 bg-black/5 px-8 py-3.5 text-sm font-medium w-full md:max-w-[10.5rem] text-black/90 backdrop-blur-sm transition hover:bg-black/10 hover:text-black active:scale-[0.99]"
            >
              View Map
            </Link>
          </div>
        </div>
      </div>

      {/* Low-contrast grid texture (very subtle) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #000 1px, transparent 1px), linear-gradient(to bottom, #000 1px, transparent 1px)",
          backgroundSize: "70px 70px",
          maskImage:
            "radial-gradient(ellipse at center, black 20%, transparent 85%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 20%, transparent 85%)",
        }}
      />
    </section>
  );
}
