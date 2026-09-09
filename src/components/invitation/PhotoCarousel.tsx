import { useEffect, useState } from "react";

interface Slide {
  url: string;
  alt: string;
}

export function PhotoCarousel({ slides }: { slides: Slide[] }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;
    const id = setInterval(() => {
      setActive((i) => (i + 1) % slides.length);
    }, 4000);
    return () => clearInterval(id);
  }, [slides.length]);

  return (
    <figure className="relative mt-12 overflow-hidden rounded-sm">
      <div className="relative aspect-[4/5] w-full">
        {slides.map((slide, i) => (
          <img
            key={slide.url}
            src={slide.url}
            alt={slide.alt}
            loading="lazy"
            className={`absolute inset-0 size-full object-cover transition-opacity duration-1000 ${
              i === active ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>
      <figcaption className="mt-4 text-center font-display text-xl font-light italic text-ink-soft">
        «De chiquita soñaba con esta noche»
      </figcaption>
      {slides.length > 1 && (
        <div className="mt-4 flex justify-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Ir a la foto ${i + 1}`}
              onClick={() => setActive(i)}
              className={`h-1.5 rounded-full transition-all ${
                i === active
                  ? "w-6 bg-foreground/80"
                  : "w-1.5 bg-foreground/25 hover:bg-foreground/40"
              }`}
            />
          ))}
        </div>
      )}
    </figure>
  );
}
