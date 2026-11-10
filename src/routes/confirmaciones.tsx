import { createFileRoute, useRouter, useRouterState } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";

import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";
import { Button } from "@/components/ui/button";
import { summarizeRsvps } from "@/lib/rsvp-summary";

type Rsvp = Database["public"]["Tables"]["rsvps"]["Row"];
type Companion = { nombre?: string; menu?: string };

export const Route = createFileRoute("/confirmaciones")({
  head: () => ({
    meta: [
      { title: "Confirmaciones · Mis XV de Milu" },
      { name: "description", content: "Lista privada de confirmaciones para los quince de Milu." },
      { property: "og:title", content: "Confirmaciones · Mis XV de Milu" },
      { property: "og:description", content: "Lista privada de confirmaciones para los quince de Milu." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ConfirmationsPage,
});

function ConfirmationsPage() {
  const router = useRouter();
  const locationKey = useRouterState({ select: (state) => state.isLoading });
  const [ready, setReady] = useState(false);
  const [email, setEmail] = useState<string | null>(null);
  const [rows, setRows] = useState<Rsvp[] | null>(null);
  const [isOwner, setIsOwner] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  const load = async () => {
    const { data: auth } = await supabase.auth.getUser();
    setEmail(auth.user?.email ?? null);
    if (!auth.user) {
      setRows(null);
      setIsOwner(false);
      setReady(true);
      return;
    }
    const { data: owner } = await supabase.rpc("has_role", { _user_id: auth.user.id, _role: "admin" });
    setIsOwner(Boolean(owner));
    if (owner) {
      const { data, error: readError } = await supabase.from("rsvps").select("*").order("created_at", { ascending: false });
      if (readError) setError("No pudimos cargar las respuestas. Probá de nuevo.");
      else setRows(data ?? []);
    }
    setReady(true);
  };

  useEffect(() => {
    void load();
  }, [locationKey]);

  const signIn = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setError(null);
    const fd = new FormData(e.currentTarget);
    const value = String(fd.get("email") ?? "").trim();
    const password = String(fd.get("password") ?? "");
    const { error: pwError } = await supabase.auth.signInWithPassword({ email: value, password });
    if (pwError) setError("Mail o contraseña incorrectos.");
    else await load();
    setSending(false);
  };

  const sendReset = async () => {
    const input = document.getElementById("email") as HTMLInputElement | null;
    const value = input?.value.trim() ?? "";
    if (!value) { setError("Escribí tu mail primero."); return; }
    setError(null);
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(value, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    if (resetError) setError("No pudimos enviar el enlace. Probá de nuevo.");
    else setSent(true);
  };

  const summary = summarizeRsvps(rows ?? []);

  return (
    <main className="min-h-screen bg-background px-6 py-14 text-foreground">
      <div className="mx-auto max-w-4xl">
        <p className="eyebrow text-center">Mis XV · Milu</p>
        <h1 className="mt-3 text-center font-display text-5xl font-light">Confirmaciones</h1>

        {!ready && <p className="mt-10 text-center text-sm text-muted-foreground">Cargando…</p>}

        {ready && !email && (
          <form onSubmit={signIn} className="mx-auto mt-10 flex max-w-sm flex-col gap-4 text-center">
            {sent ? (
              <p className="text-sm text-muted-foreground">Te enviamos un enlace a tu correo para crear tu contraseña.</p>
            ) : (
              <>
                <label htmlFor="email" className="eyebrow">Mail</label>
                <input id="email" name="email" type="email" required autoComplete="email" className="border-b border-border bg-transparent py-3 text-center text-sm focus:outline-none" />
                <label htmlFor="password" className="eyebrow">Contraseña</label>
                <input id="password" name="password" type="password" required autoComplete="current-password" className="border-b border-border bg-transparent py-3 text-center text-sm focus:outline-none" />
                {error && <p className="text-xs text-destructive">{error}</p>}
                <Button type="submit" disabled={sending} className="silver-button h-auto px-8 py-3 text-[11px] uppercase tracking-[0.28em]">{sending ? "Entrando…" : "Entrar"}</Button>
                <button type="button" onClick={sendReset} className="text-xs text-muted-foreground underline">Crear u olvidé mi contraseña</button>
              </>
            )}
          </form>
        )}

        {ready && email && !isOwner && (
          <p className="mt-10 text-center text-sm text-muted-foreground">Esta cuenta no tiene acceso a la lista.</p>
        )}

        {ready && isOwner && rows && (
          <>
            <div className="mt-10 grid grid-cols-3 gap-3 text-center">
              <Stat label="Asisten" value={summary.guests} />
              <Stat label="Respuestas" value={summary.responses} />
              <Stat label="No asisten" value={summary.declined} />
            </div>
            <div className="mt-8 flex flex-col gap-4">
              {rows.length === 0 && <p className="text-center text-sm text-muted-foreground">Todavía no hay confirmaciones.</p>}
              {rows.map((r) => {
                const companions = Array.isArray(r.acompanantes) ? (r.acompanantes as Companion[]) : [];
                return (
                  <article key={r.id} className="border border-border bg-card p-5 text-sm">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h2 className="font-display text-2xl">{r.nombre}</h2>
                      <span className="eyebrow">{r.asiste ? `Asiste · ${r.personas} ${r.personas === 1 ? "persona" : "personas"}` : "No asiste"}</span>
                    </div>
                    <p className="mt-2 text-muted-foreground">Alimentación: {r.menu}</p>
                    {companions.map((c, i) => (
                      <p key={i} className="text-muted-foreground">Acompañante: {c.nombre} · {c.menu}</p>
                    ))}
                    {r.cancion && <p className="mt-2">Canción: {r.cancion}</p>}
                    {r.mensaje && <p className="mt-2 italic">«{r.mensaje}»</p>}
                    <p className="mt-3 text-[10px] text-muted-foreground">{new Date(r.created_at).toLocaleString("es-AR")}</p>
                  </article>
                );
              })}
            </div>
          </>
        )}

        {ready && email && (
          <Button variant="link" onClick={async () => {
            const { queryClient } = router.options.context;
            await queryClient.cancelQueries();
            queryClient.clear();
            setRows(null);
            setIsOwner(false);
            setEmail(null);
            await supabase.auth.signOut();
            await router.navigate({ to: "/confirmaciones", replace: true });
          }} className="mx-auto mt-10 block text-xs uppercase tracking-[0.2em] text-muted-foreground underline">
            Salir
          </Button>
        )}
      </div>
    </main>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="border border-border bg-card p-4">
      <p className="font-display text-4xl">{value}</p>
      <p className="eyebrow mt-1">{label}</p>
    </div>
  );
}
