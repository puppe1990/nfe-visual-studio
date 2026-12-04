import type { ReactNode } from "react";

import { LandingHeader } from "./LandingHeader";

export function LandingAuthFrame({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <div className="landing min-h-screen">
      <div className="landing-grain" aria-hidden />
      <LandingHeader signedIn={false} />
      <main className="relative z-10 mx-auto w-full max-w-sm px-5 pb-16">
        <div className="landing-sheet rounded-[var(--radius)] border border-[var(--landing-rule)] p-6">
          <h1 className="landing-display text-2xl font-semibold">{title}</h1>
          <p className="mt-1 text-sm text-[var(--landing-mute)]">{subtitle}</p>
          {children}
        </div>
      </main>
    </div>
  );
}
