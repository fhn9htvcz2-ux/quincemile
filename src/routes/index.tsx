import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { Countdown } from "@/components/invitation/Countdown";
import { Reveal } from "@/components/invitation/Reveal";
import { RsvpForm } from "@/components/invitation/RsvpForm";
import { Trivia } from "@/components/invitation/Trivia";
import bokehAsset from "@/assets/noche-estrellas.jpg.asset.json";
import portraitAsset from "@/assets/milu-retrato.jpg.asset.json";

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
  }),
  component: Invitation,
});

const EVENT_DATE = new Date("2027-04-23T21:00:00-03:00");

function Ornament() {
  return (
    <div className="mx-auto flex w-full max-w-[220px] items-center gap-4">
      <span className="rule-thin flex-1" />
      <span className="text-champagne">✦</span>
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
  const [entered, setEntered] = useState(false);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      {/* Portada de bienvenida */}
      <div
        aria-hidden={entered}
        className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-background px-8 text-center transition-all duration-1000 ${
          entered ? "pointer-events-none -translate-y-6 opacity-0" : "opacity-100"
        }`}
      >
        <img
          src={bokehAsset.url}
          alt=""
          width={912}
          height={1280}
          className="pointer-events-none absolute inset-0 size-full object-cover opacity-60"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/60 via-background/30 to-background/80" />
        <p className="eyebrow relative">Bienvenido</p>
        <h1 className="relative mt-6 font-display text-5xl font-light tracking-wide text-foreground">
          Mis 15 · Milu
        </h1>
        <p className="relative mt-5 max-w-xs text-[11px] uppercase leading-relaxed tracking-[0.2em] text-muted-foreground">
          Quiero que seas parte de esta noche tan importante para mí
        </p>
        <button
          onClick={() => setEntered(true)}
          className="relative mt-10 bg-champagne-deep px-10 py-4 text-[11px] font-medium uppercase tracking-[0.3em] text-primary-foreground transition-opacity hover:opacity-90"
        >
          Ingresar
        </button>
      </div>

      {/* Hero */}
      <header className="relative flex min-h-[92svh] flex-col items-center justify-center overflow-hidden px-7 text-center">
        <img
          src={bokehAsset.url}
          alt=""
          width={912}
          height={1280}
          className="pointer-events-none absolute inset-0 size-full object-cover opacity-70"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/70 via-background/40 to-background" />
        <div className="relative w-full max-w-md">
          <p className="eyebrow">23 · 04 · 2027</p>
          <h2 className="mt-6 font-display text-6xl font-light leading-none tracking-wide text-foreground">
            Mis <span className="italic text-champagne-deep">XV</span>
          </h2>
          <p className="mt-3 font-script text-6xl font-normal text-foreground">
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
            className="mt-7 inline-block border border-champagne px-8 py-3 text-[11px] font-medium uppercase tracking-[0.28em] text-champagne-deep transition-colors hover:bg-champagne/20"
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
            Elegante. Los colores azul y plateado se reservan para la quinceañera.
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
            href="#album"
            className="mt-8 inline-block border border-champagne px-8 py-3 text-[11px] font-medium uppercase tracking-[0.28em] text-champagne-deep transition-colors hover:bg-champagne/20"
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
          <a
            href="#cuenta"
            className="mt-8 inline-block border border-champagne px-8 py-3 text-[11px] font-medium uppercase tracking-[0.28em] text-champagne-deep transition-colors hover:bg-champagne/20"
          >
            Ver cuenta
          </a>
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
        </Reveal>
      </Section>

      <footer className="px-7 pb-16 pt-4 text-center">
        <p className="font-display text-2xl font-light tracking-[0.3em] text-foreground">XV</p>
        <p className="mt-3 text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
          Milu · 23 de abril 2027
        </p>
      </footer>
    </div>
  );
}
