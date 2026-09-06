import { useState, type FormEvent } from "react";

const fieldClass =
  "w-full border-0 border-b border-border bg-transparent px-0 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-champagne focus:outline-none";

const labelClass = "text-[10px] font-medium uppercase tracking-[0.24em] text-muted-foreground";

export function RsvpForm() {
  const [sent, setSent] = useState(false);
  const [asiste, setAsiste] = useState<"si" | "no" | null>(null);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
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
        <input id="nombre" required placeholder="Tu nombre completo" className={fieldClass} />
      </div>

      <div>
        <label className={labelClass} htmlFor="personas">
          Número de personas
        </label>
        <select id="personas" className={fieldClass} defaultValue="1">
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
          ¿Algún requerimiento en la alimentación?
        </label>
        <select id="menu" className={fieldClass} defaultValue="Ninguno">
          {["Ninguno", "Vegano", "Vegetariano", "Celíaco", "Intolerante a la lactosa"].map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelClass} htmlFor="cancion">
          ¿Qué canción no puede faltar?
        </label>
        <input id="cancion" placeholder="Tu tema para la pista" className={fieldClass} />
      </div>

      <div>
        <label className={labelClass} htmlFor="telefono">
          Teléfono de contacto
        </label>
        <input id="telefono" required placeholder="+54 9 11 ..." className={fieldClass} />
      </div>

      <div>
        <label className={labelClass} htmlFor="mensaje">
          Sumá un mensaje bonito
        </label>
        <textarea id="mensaje" rows={3} placeholder="Escribime unas palabras" className={fieldClass} />
      </div>

      <button
        type="submit"
        className="mt-2 bg-champagne-deep px-8 py-4 text-[11px] font-medium uppercase tracking-[0.3em] text-primary-foreground transition-opacity hover:opacity-90"
      >
        Enviar confirmación
      </button>
    </form>
  );
}
