import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";

import { LandingAuthFrame } from "../components/landing/LandingAuthFrame";
import { PasswordInput } from "../components/PasswordInput";
import { loginFn } from "../fns/auth-functions";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [{ title: "Entrar — NFeFácil" }],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Figtree:wght@400;500;600;700&display=swap",
      },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    const result = await loginFn({ data: { email, password } });
    setSaving(false);
    if (!result.ok) {
      setError(result.error.message);
      return;
    }
    await navigate({ to: "/painel" });
  }

  return (
    <LandingAuthFrame
      title="Entrar no NFeFácil"
      subtitle="Cada e-mail acessa só as empresas vinculadas a ele."
    >
      <form onSubmit={(e) => void submit(e)} className="mt-5 space-y-4">
        {error && (
          <p className="text-sm text-destructive" role="alert">
            {error}
          </p>
        )}
        <label className="block text-sm">
          <span className="text-[var(--landing-mute)]">E-mail</span>
          <input
            type="email"
            className="landing-input mt-1.5"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>
        <label className="block text-sm">
          <span className="text-[var(--landing-mute)]">Senha</span>
          <PasswordInput
            value={password}
            onChange={setPassword}
            required
            className="border-[var(--landing-rule)] bg-[var(--landing-sheet)] text-[var(--landing-ink)]"
          />
        </label>
        <button type="submit" disabled={saving} className="landing-btn h-10 w-full">
          {saving ? "Entrando…" : "Entrar"}
        </button>
        <p className="text-center text-sm text-[var(--landing-mute)]">
          Nova empresa?{" "}
          <Link to="/cadastro" className="text-[var(--landing-ink)] underline">
            Criar conta
          </Link>
        </p>
      </form>
    </LandingAuthFrame>
  );
}
