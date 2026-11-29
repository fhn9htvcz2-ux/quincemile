import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

import { Countdown } from "@/components/invitation/Countdown";
import { PhotoCarousel } from "@/components/invitation/PhotoCarousel";
import { Reveal } from "@/components/invitation/Reveal";
import { RsvpForm } from "@/components/invitation/RsvpForm";
import { Trivia } from "@/components/invitation/Trivia";
import audioAsset from "@/assets/musica-fondo.mp3.asset.json";
import silverBackground from "@/assets/fondo-plateado-milu.jpg";
import bebeAsset from "@/assets/milu-bebe.jpg.asset.json";
import gimnasiaAsset from "@/assets/milu-gimnasia.jpg.asset.json";
import nieveAsset from "@/assets/milu-nieve.jpg.asset.json";
import portraitAsset from "@/assets/milu-retrato.jpg.asset.json";


const CHILDHOOD_SLIDES = [
  { url: bebeAsset.url, alt: "Milu de bebé" },
  { url: nieveAsset.url, alt: "Milu en la nieve" },
  { url: gimnasiaAsset.url, alt: "Milu haciendo gimnasia" },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mis 15 · Milu — Invitación digital" },
      {
        name: "description",
        content:
          "Invitación digital a los quince de Milu: 23 de abril, 21:00 hs en Jano’s Martínez. Confirmá tu asistencia, mirá el dress code y sumá tu canción.",
      },
      { property: "og:title", content: "Mis 15 · Milu — Invitación digital" },
      {
        property: "og:description",
        content:
          "23 de abril, 21:00 hs en Jano’s Martínez. Confirmá tu asistencia y sumate a una noche inolvidable.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preload", href: "/fonts/rasley-heights.otf", as: "font", type: "font/otf", crossOrigin: "anonymous" },
    ],
  }),
  component: Invitation,
});

const EVENT_DATE = new Date("2027-04-23T21:00:00-03:00");

function Ornament() {
  return (
    <div className="mx-auto flex w-full max-w-[220px] items-center gap-4">
      <span className="rule-thin flex-1" />
      <span className="glow-slow metallic-text text-lg">✦</span>
      <span className="rule-thin flex-1" />
    </div>
  );
}

function Section({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`px-7 py-20 ${className}`}>
      <div className="mx-auto w-full max-w-md">{children}</div>
    </section>
  );
}

function Invitation() {
  const [nameFontReady, setNameFontReady] = useState(false);
  const [entered, setEntered] = useState(false);
  const [cuentaOpen, setCuentaOpen] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    let active = true;
    void document.fonts.load('400 72px "Rasley Heights"', "Milu")
      .then((fonts) => {
        if (active && fonts.length > 0) setNameFontReady(true);
      })
      .catch(() => {
        // Never reveal fallback lettering if the custom font cannot load.
      });
    return () => { active = false; };
  }, []);

  const handleEnter = () => {
    setEntered(true);
    const audio = audioRef.current;
    if (audio) {
      audio.play().then(() => setMusicPlaying(true)).catch(() => setMusicPlaying(false));
    }
  };

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().then(() => setMusicPlaying(true)).catch(() => setMusicPlaying(false));
    } else {
      audio.pause();
      setMusicPlaying(false);
    }
  };


  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      {/* Portada de bienvenida */}
      <div
        aria-hidden={entered}
        className={`sparkle-field fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-background px-8 text-center transition-all duration-1000 ${
          entered ? "pointer-events-none -translate-y-6 opacity-0" : "opacity-100"
        }`}
      >
        <img
          src={silverBackground}
          alt=""
          width={912}
          height={1280}
          className="pointer-events-none absolute inset-0 size-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-background/10" />
        <h1 className="relative font-display text-6xl font-light tracking-wide text-foreground">
          Mis XV
        </h1>
        <p className={`relative mt-2 px-8 font-script text-7xl leading-[1.6] text-foreground ${nameFontReady ? "visible" : "invisible"}`}>Milu</p>
        <p className="relative mt-6 max-w-xs text-[11px] uppercase leading-relaxed tracking-[0.2em] text-muted-foreground">
          Quiero que seas parte de esta noche tan importante para mí
        </p>
        <button
          onClick={handleEnter}
          className="silver-button relative mt-10 px-10 py-4 text-[11px] font-medium uppercase tracking-[0.3em] transition-all"
        >
          Ingresar
        </button>

      </div>

      {/* Hero */}
      <header className="sparkle-field relative flex min-h-[92svh] flex-col items-center justify-center overflow-hidden px-7 text-center">
        <img
          src={silverBackground}
          alt=""
          width={912}
          height={1280}
          className="pointer-events-none absolute inset-0 size-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/5 via-background/10 to-background" />
        <div className="relative w-full max-w-md">
          <p className="eyebrow">23 · 04 · 2027</p>
          <h2 className="mt-6 font-display text-6xl font-light leading-none tracking-wide text-foreground">
            Mis <span className="italic">XV</span>
          </h2>
          <p className={`mt-3 px-8 font-script text-6xl font-normal leading-[1.6] text-foreground ${nameFontReady ? "visible" : "invisible"}`}>
            Milu
          </p>
          <div className="mt-8">
            <Ornament />
          </div>
          <div className="mt-10">
            <Countdown target={EVENT_DATE} />
          </div>
        </div>
      </header>

      {/* Cuándo y dónde */}
      <Section>
        <Reveal className="text-center">
          <p className="eyebrow">¿Cuándo?</p>
          <p className="mt-4 font-display text-4xl font-light text-foreground">23 de abril 2027</p>
          <p className="mt-2 text-xs uppercase tracking-[0.28em] text-muted-foreground">| 21:00 a 05:00 hs |</p>
        </Reveal>

        <div className="my-14">
          <Ornament />
        </div>

        <Reveal className="text-center" delay={100}>
          <p className="eyebrow">¿Dónde?</p>
          <p className="mt-4 font-display text-4xl font-light text-foreground">Jano’s Martínez</p>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            Monseñor Larumbe 821 · Martínez, Buenos Aires
          </p>
          <a
            href="https://maps.google.com/?q=Janos+Martinez+Monsenor+Larumbe+821"
            target="_blank"
            rel="noreferrer"
            className="silver-button mt-7 inline-block px-8 py-3 text-[11px] font-medium uppercase tracking-[0.28em] transition-all"
          >
            Cómo llegar
          </a>
        </Reveal>
      </Section>

      {/* Dress code */}
      <Section className="bg-secondary/60">
        <Reveal className="text-center">
          <p className="eyebrow">Dress code</p>
          <p className="mt-4 font-display text-5xl font-light tracking-wide text-foreground">Elegante</p>
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
            Los colores azul y plateado se reservan para la quinceañera.
          </p>
        </Reveal>
      </Section>

      {/* Retrato */}
      <Reveal>
        <figure className="relative mx-auto w-full max-w-md px-7 py-20">
          <img
            src={portraitAsset.url}
            alt="Milu sentada sobre las rocas frente al mar"
            width={1920}
            height={1440}
            loading="lazy"
            className="w-full object-cover"
          />
          <figcaption className="mt-5 text-center font-display text-xl font-light italic text-ink-soft">
            «Que la noche nos encuentre bailando»
          </figcaption>
        </figure>
      </Reveal>

      {/* Álbum compartido */}
      <Section className="bg-secondary/60">
        <Reveal className="text-center">
          <p className="eyebrow">Quiero ver tus fotos</p>
          <p className="mt-5 text-xs uppercase leading-relaxed tracking-[0.18em] text-muted-foreground">
            Pueden subir todas sus fotos del evento a mi álbum compartido
          </p>
          <a
            href="https://drive.google.com/drive/folders/1hnCZ6TLwYVJs2un1ODlLqYQUoV87f983"
            target="_blank"
            rel="noreferrer"
            className="silver-button mt-8 inline-block px-8 py-3 text-[11px] font-medium uppercase tracking-[0.28em] transition-all"
          >
            Ir al álbum
          </a>
        </Reveal>
      </Section>

      {/* Trivia */}
      <Section>
        <Reveal className="flex flex-col items-center text-center">
          <p className="eyebrow">¿Cuánto me conocés?</p>
          <p className="mt-4 font-display text-4xl font-light text-foreground">Juguemos un poco</p>
          <div className="mt-9 flex w-full justify-center">
            <Trivia />
          </div>
        </Reveal>
      </Section>

      {/* Regalos */}
      <Section className="bg-secondary/60">
        <Reveal className="text-center">
          <p className="eyebrow">Regalos</p>
          <p className="mt-5 text-xs uppercase leading-relaxed tracking-[0.18em] text-muted-foreground">
            Nada es más importante que tu presencia, pero si deseás hacerme un presente podés
            depositarlo en la siguiente cuenta
          </p>
          <button
            type="button"
            onClick={() => setCuentaOpen(true)}
            className="silver-button mt-8 inline-block px-8 py-3 text-[11px] font-medium uppercase tracking-[0.28em] transition-all"
          >
            Ver cuenta
          </button>

        </Reveal>
      </Section>

      {/* Frase */}
      <Section>
        <Reveal className="text-center">
          <Ornament />
          <p className="my-10 font-display text-3xl font-light leading-snug text-foreground">
            Hagamos que sea realmente <em className="italic text-champagne-deep">inolvidable</em>
          </p>
          <Ornament />
        </Reveal>
      </Section>

      {/* RSVP */}
      <Section className="bg-secondary/60">
        <Reveal>
          <div className="text-center">
            <p className="eyebrow">Confirmá tu asistencia</p>
            <p className="mt-4 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Antes del 20 de marzo 2027
            </p>
          </div>
          <div className="mt-10">
            <RsvpForm />
          </div>
          <PhotoCarousel slides={CHILDHOOD_SLIDES} />
        </Reveal>
      </Section>

      <footer className="px-7 pb-16 pt-4 text-center">
        <p className="font-display text-2xl font-light tracking-[0.3em] text-foreground">XV</p>
        <p className="mt-3 text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
          Milu · 23 de abril 2027
        </p>
      </footer>

      <audio ref={audioRef} src={audioAsset.url} loop preload="auto" />

      {entered && (
        <button
          type="button"
          onClick={toggleMusic}
          aria-label={musicPlaying ? "Pausar música" : "Reproducir música"}
          className="silver-button fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full p-0 text-lg shadow-lg transition-all"
        >
          {musicPlaying ? (
            <span aria-hidden="true" className="flex items-center gap-1">
              <span className="h-4 w-0.5 bg-silver-light" />
              <span className="h-4 w-0.5 bg-silver-light" />
            </span>
          ) : (
            <span aria-hidden="true">♫</span>
          )}
        </button>
      )}

      {cuentaOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 px-6 backdrop-blur-sm"
          onClick={() => setCuentaOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="w-full max-w-sm border border-champagne/60 bg-background p-8 text-center shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="font-display text-2xl font-light tracking-wide text-foreground">Regalos</p>
            <p className="mt-5 text-sm uppercase tracking-[0.2em] text-muted-foreground">
              Alias
            </p>
            <p className="mt-2 font-display text-3xl font-light text-champagne-deep">milena.iara.mp</p>
            <button
              type="button"
              onClick={() => setCuentaOpen(false)}
              className="silver-button mt-8 px-8 py-3 text-[11px] font-medium uppercase tracking-[0.28em] transition-all"
            >
              Cerrar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

