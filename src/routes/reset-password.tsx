import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/reset-password")({
  head: () => ({
    meta: [
      { title: "Crear contraseña · Mis XV de Milu" },
      { name: "description", content: "Creá tu contraseña para ver las confirmaciones de Milu." },
      { property: "og:title", content: "Crear contraseña · Mis XV de Milu" },
      { property: "og:description", content: "Creá tu contraseña para ver las confirmaciones de Milu." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ResetPasswordPage,
});

function ResetPasswordPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const save = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const password = String(new FormData(e.currentTarget).get("password") ?? "");
    if (password.length < 6) { setError("Usá al menos 6 caracteres."); return; }
    setSaving(true);
    setError(null);
    const { error: updateError } = await supabase.auth.updateUser({ password });
    setSaving(false);
    if (updateError) setError("No pudimos guardar la contraseña. Pedí un enlace nuevo.");
    else await router.navigate({ to: "/confirmaciones" });
  };

  return (
    <main className="min-h-screen bg-background px-6 py-14 text-foreground">
      <form onSubmit={save} className="mx-auto mt-10 flex max-w-sm flex-col gap-4 text-center">
        <h1 className="font-display text-4xl font-light">Nueva contraseña</h1>
        <input name="password" type="password" required autoComplete="new-password" className="border-b border-border bg-transparent py-3 text-center text-sm focus:outline-none" />
        {error && <p className="text-xs text-destructive">{error}</p>}
        <Button type="submit" disabled={saving} className="silver-button h-auto px-8 py-3 text-[11px] uppercase tracking-[0.28em]">{saving ? "Guardando…" : "Guardar"}</Button>
      </form>
    </main>
  );
}
