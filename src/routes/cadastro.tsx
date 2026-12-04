import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";

import { LandingAuthFrame } from "../components/landing/LandingAuthFrame";
import { PasswordInput } from "../components/PasswordInput";
import { registerFn } from "../fns/auth-functions";

export const Route = createFileRoute("/cadastro")({
  head: () => ({
    meta: [{ title: "Criar conta — NFeFácil" }],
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
  component: RegisterPage,
});

function RegisterPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [document, setDocument] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    const result = await registerFn({
      data: { email, name, password, companyName, document, whatsapp },
    });
    setSaving(false);
    if (!result.ok) {
      setError(result.error.message);
      return;
    }
    await navigate({ to: "/painel" });
  }

  return (
    <LandingAuthFrame title="Nova conta" subtitle="Cria um workspace isolado para o seu CNPJ.">
      <form onSubmit={(e) => void submit(e)} className="mt-5 space-y-4">
        {error && (
          <p className="text-sm text-destructive" role="alert">
            {error}
          </p>
        )}
        <label className="block text-sm">
          <span className="text-[var(--landing-mute)]">Seu nome</span>
          <input
            className="landing-input mt-1.5"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </label>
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
          <span className="text-[var(--landing-mute)]">WhatsApp</span>
          <input
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="(11) 99999-9999"
            className="landing-input mt-1.5"
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            required
          />
        </label>
        <label className="block text-sm">
          <span className="text-[var(--landing-mute)]">Senha</span>
          <PasswordInput
            value={password}
            onChange={setPassword}
            minLength={8}
            required
            className="border-[var(--landing-rule)] bg-[var(--landing-sheet)] text-[var(--landing-ink)]"
          />
        </label>
        <label className="block text-sm">
          <span className="text-[var(--landing-mute)]">Razão social</span>
          <input
            className="landing-input mt-1.5"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            required
          />
        </label>
        <label className="block text-sm">
          <span className="text-[var(--landing-mute)]">CNPJ</span>
          <input
            className="landing-input mt-1.5"
            value={document}
            onChange={(e) => setDocument(e.target.value)}
            required
          />
        </label>
        <button type="submit" disabled={saving} className="landing-btn h-10 w-full">
          {saving ? "Criando…" : "Criar conta"}
        </button>
        <p className="text-center text-sm text-[var(--landing-mute)]">
          Já tem acesso?{" "}
          <Link to="/login" className="text-[var(--landing-ink)] underline">
            Entrar
          </Link>
        </p>
      </form>
    </LandingAuthFrame>
  );
}
