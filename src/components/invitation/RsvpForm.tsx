import { useState, type FormEvent } from "react";

import { supabase } from "@/integrations/supabase/client";

const fieldClass =
  "w-full border-0 border-b border-border bg-transparent px-0 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-champagne focus:outline-none";

const labelClass = "text-[10px] font-medium uppercase tracking-[0.24em] text-muted-foreground";

export function RsvpForm() {
  const [sent, setSent] = useState(false);
  const [asiste, setAsiste] = useState<"si" | "no" | null>(null);
  const [personas, setPersonas] = useState(1);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!asiste) {
      setError("Elegí si confirmás o no tu asistencia.");
      return;
    }
    const f = new FormData(e.currentTarget);
    const text = (k: string) => String(f.get(k) ?? "").trim();
    const acompanantes = Array.from({ length: personas - 1 }, (_, i) => ({
      nombre: text(`acompanante-${i}-nombre`),
      menu: text(`acompanante-${i}-menu`) || "Ninguno",
    }));
    setSaving(true);
    setError(null);
    const { error: insertError } = await supabase.from("rsvps").insert({
      nombre: text("nombre"),
      asiste: asiste === "si",
      personas,
      menu: text("menu") || "Ninguno",
      acompanantes,
      cancion: text("cancion") || null,
      mensaje: text("mensaje") || null,
    });
    setSaving(false);
    if (insertError) {
      setError("No pudimos enviar tu confirmación. Probá de nuevo.");
      return;
    }
    setSent(true);
  };

  if (sent) {
    return (
      <div className="border border-champagne/60 px-6 py-12 text-center">
        <p className="font-display text-3xl font-light text-foreground">¡Gracias!</p>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {asiste === "no"
            ? "Te vamos a extrañar esa noche."
            : "Tu confirmación quedó registrada. ¡Nos vemos el 23 de abril!"}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-7 text-left">
      <div>
        <label className={labelClass} htmlFor="nombre">
          Nombre y apellido
        </label>
        <input
          id="nombre"
          name="nombre"
          required
          minLength={3}
          maxLength={100}
          autoComplete="name"
          placeholder="Tu nombre completo"
          className={fieldClass}
        />
      </div>

      <div>
        <label className={labelClass} htmlFor="personas">
          Número de personas
        </label>
        <select
          id="personas"
          name="personas"
          className={fieldClass}
          value={personas}
          onChange={(event) => setPersonas(Number(event.target.value))}
        >
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <option key={n} value={n}>
              {n} {n === 1 ? "persona" : "personas"}
            </option>
          ))}
        </select>
      </div>

      <div>
        <span className={labelClass}>¿Confirmás tu asistencia?</span>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setAsiste("si")}
            className={`border px-4 py-3 text-[11px] uppercase tracking-[0.2em] transition-colors ${
              asiste === "si"
                ? "border-champagne bg-champagne/25 text-champagne-deep"
                : "border-border text-ink-soft hover:border-champagne"
            }`}
          >
            ¡Confirmo!
          </button>
          <button
            type="button"
            onClick={() => setAsiste("no")}
            className={`border px-4 py-3 text-[11px] uppercase tracking-[0.2em] transition-colors ${
              asiste === "no"
                ? "border-champagne bg-champagne/25 text-champagne-deep"
                : "border-border text-ink-soft hover:border-champagne"
            }`}
          >
            No podré
          </button>
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="menu">
          ¿Tenés algún requerimiento en la alimentación?
        </label>
        <select id="menu" name="menu" className={fieldClass} defaultValue="Ninguno">
          {["Ninguno", "Vegano", "Vegetariano", "Celíaco", "Intolerante a la lactosa"].map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </div>

      {personas > 1 && (
        <fieldset className="flex flex-col gap-7 border-y border-border py-7">
          <legend className="px-3 text-center font-display text-2xl font-light text-foreground">
            {personas === 2 ? "Tu acompañante" : "Tus acompañantes"}
          </legend>
          {Array.from({ length: personas - 1 }, (_, index) => (
            <div key={index} className="flex flex-col gap-5">
              <p className={labelClass}>Acompañante {index + 1}</p>
              <div>
                <label className={labelClass} htmlFor={`acompanante-${index}-nombre`}>
                  Nombre y apellido
                </label>
                <input
                  id={`acompanante-${index}-nombre`}
                  name={`acompanante-${index}-nombre`}
                  required
                  minLength={3}
                  maxLength={100}
                  autoComplete="name"
                  placeholder="Nombre completo"
                  className={fieldClass}
                />
              </div>
              <div>
                <label className={labelClass} htmlFor={`acompanante-${index}-menu`}>
                  Requerimiento alimenticio
                </label>
                <select
                  id={`acompanante-${index}-menu`}
                  name={`acompanante-${index}-menu`}
                  className={fieldClass}
                  defaultValue="Ninguno"
                >
                  {["Ninguno", "Vegano", "Vegetariano", "Celíaco", "Intolerante a la lactosa"].map(
                    (option) => (
                      <option key={option}>{option}</option>
                    ),
                  )}
                </select>
              </div>
            </div>
          ))}
        </fieldset>
      )}

      <div>
        <label className={labelClass} htmlFor="cancion">
          ¿Qué canción no puede faltar?
        </label>
        <input
          id="cancion"
          name="cancion"
          maxLength={150}
          placeholder="Tu tema para la pista"
          className={fieldClass}
        />
      </div>

      <div>
        <label className={labelClass} htmlFor="mensaje">
          Sumá un mensaje bonito
        </label>
        <textarea
          id="mensaje"
          name="mensaje"
          rows={3}
          maxLength={1000}
          placeholder="Escribime unas palabras"
          className={fieldClass}
        />
      </div>

      {error && <p role="alert" className="text-center text-xs text-destructive">{error}</p>}

      <button
        type="submit"
        disabled={saving}
        className="silver-button mt-2 px-8 py-4 text-[11px] font-medium uppercase tracking-[0.3em] transition-all disabled:opacity-70"
      >
        {saving ? "Enviando…" : "Enviar confirmación"}
      </button>
    </form>
  );
}
