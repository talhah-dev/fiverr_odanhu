import React from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

export default function BrandCardsCarousel() {
  const items = SLIDES; // internal data array (edit below)

  const autoplay = React.useRef(
    Autoplay({ delay: 3500, stopOnInteraction: true, stopOnMouseEnter: true })
  );

  // align center so the middle snap is the active/selected one
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "center", containScroll: "trimSnaps" },
    [autoplay.current]
  );
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const [scrollSnaps, setScrollSnaps] = React.useState([]);

  React.useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    setScrollSnaps(emblaApi.scrollSnapList());
    onSelect();

    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", () => {
      setScrollSnaps(emblaApi.scrollSnapList());
      onSelect();
    });
  }, [emblaApi]);

  const scrollTo = (i) => emblaApi && emblaApi.scrollTo(i);
  const scrollPrev = () => emblaApi && emblaApi.scrollPrev();
  const scrollNext = () => emblaApi && emblaApi.scrollNext();

  // Keyboard arrows
  const onKeyDown = (e) => {
    if (e.key === "ArrowLeft") scrollPrev();
    if (e.key === "ArrowRight") scrollNext();
  };

  return (
    <section className="relative" aria-label="Brands carousel" onKeyDown={onKeyDown} tabIndex={0}>
      {/* Viewport */}
      <div className="overflow-hidden" ref={emblaRef}>
        {/* Track; padding trick via negative margins for consistent gaps */}
        <div className="flex -mx-2 cursor-grab active:cursor-grabbing select-none">
          {items.map((b, i) => {
            const isActive = i === selectedIndex;
            return (
              <div
                key={b.id ?? i}
                className={
                  // basis: full on mobile, 2/3 on sm for emphasis, 1/3 on lg; tweak as desired
                  "min-w-0 shrink-0 basis-[85%] sm:basis-2/3 lg:basis-1/3 px-2"
                }
              >
                <figure
                  className={`relative overflow-hidden rounded-2xl ring-1 ring-gray-200 shadow-sm transition-all duration-500 will-change-transform ${isActive
                    ? "scale-100"
                    : "scale-95 opacity-90"
                    }`}
                >
                  {/* Image */}
                  <img
                    src={b.image || PLACEHOLDER}
                    alt={b.title || b.name || `Slide ${i + 1}`}
                    className="h-full w-full object-cover aspect-[4/5] transition-transform duration-700 group-hover:scale-105"
                    loading={i === 0 ? "eager" : "lazy"}
                  />

                  {/* Top‑left tag pill */}
                  <div className="absolute left-3 top-3">
                    <span className="inline-flex items-center rounded-full bg-white/90 px-2.5 py-0.5 text-xs font-medium text-gray-900 ring-1 ring-gray-200 shadow">
                      {b.tag || "Sale"}
                    </span>
                  </div>

                  {/* Bottom caption overlay (≈1–2 lines, clamped) */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
                  <figcaption className="absolute inset-x-3 bottom-3 text-white">
                    <p
                      className="text-sm leading-snug drop-shadow"
                      style={{
                        display: "-webkit-box",
                        WebkitLineClamp: 2, // ~1.5–2 lines
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}
                    >
                      {b.caption || b.subtitle || b.name}
                    </p>
                  </figcaption>
                </figure>
              </div>
            );
          })}
        </div>
      </div>

      {/* Arrows */}
      <NavArrow side="left" onClick={scrollPrev} />
      <NavArrow side="right" onClick={scrollNext} />

      {/* Dots */}
      {scrollSnaps.length > 1 && (
        <div className="mt-5 flex items-center justify-center gap-2">
          {scrollSnaps.map((_, i) => (
            <button
              key={i}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => scrollTo(i)}
              className={`h-2.5 rounded-full transition-all ${i === selectedIndex ? "bg-gray-900 w-6" : "bg-gray-300 w-2.5"
                }`}
            />
          ))}
        </div>
      )}
    </section>
  );
}

function NavArrow({ side, onClick }) {
  const isLeft = side === "left";
  return (
    <button
      aria-label={isLeft ? "Previous" : "Next"}
      onClick={onClick}
      className={`absolute ${isLeft ? "left-2" : "right-2"} top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-gray-900 shadow-md ring-1 ring-gray-200 hover:bg-white`}
    >
      {isLeft ? <ChevronLeft /> : <ChevronRight />}
    </button>
  );
}

function ChevronLeft() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
      <path d="M15 18l-6-6 6-6" />
    </svg>
  );
}
function ChevronRight() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
      <path d="M9 6l6 6-6 6" />
    </svg>
  );
}

// ------- Data (edit or replace) -------
const PLACEHOLDER =
  "https://images.unsplash.com/photo-1485125639709-a60c3a500bf1?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

const SLIDES = [
  {
    id: 1,
    name: "Maison Natan",
    caption: "Elegant couture with modern silhouettes.",
    tag: "Sale",
    image:
      "https://plus.unsplash.com/premium_photo-1674718917175-70e7062732e5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjF8fGphY2tldHN8ZW58MHx8MHx8fDA%3D",
  },
  {
    id: 2,
    name: "Essentiel Antwerp",
    caption: "Bold prints & joyful palettes.",
    tag: "New",
    image:
      "https://plus.unsplash.com/premium_photo-1727942420153-8573424d2a83?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Y2xvdGhpbmclMjBtb2RlbCUyMG1hbnxlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    id: 3,
    name: "Dries Van Noten",
    caption: "Prints, tailoring, and studied eccentricity.",
    tag: "Hot",
    image:
      "https://plus.unsplash.com/premium_photo-1727942421523-13ef5b5ebd78?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nzd8fG1hbiUyMG1vZGVsJTIwd2l0aCUyMHBsYWluJTIwYmFja2dyb3VuZHxlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    id: 4,
    name: "Arte Antwerp",
    caption: "Minimal lines meet graphic street codes.",
    tag: "Sale",
    image:
      "https://plus.unsplash.com/premium_photo-1708274138198-b6c96bc5cd5e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTd8fGphY2tldHN8ZW58MHx8MHx8fDA%3D",
  },
  {
    id: 5,
    name: "Neon Atelier",
    caption: "Playful textures and luminous accents.",
    tag: "Sale",
    image:
      "https://images.unsplash.com/photo-1619603364937-8d7af41ef206?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjN8fGNsb3RoaW5nJTIwbW9kZWwlMjBtYW58ZW58MHx8MHx8fDA%3D",
  },
  {
    id: 6,
    name: "Stone & Thread",
    caption: "Technical fabrics for city to trail.",
    tag: "Sale",
    image:
      "https://images.unsplash.com/photo-1742518424556-839a9846adee?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fG1hbiUyMG1vZGVsJTIwd2l0aCUyMHBsYWluJTIwYmFja2dyb3VuZHxlbnwwfHwwfHx8MA%3D%3D",
  },
];
