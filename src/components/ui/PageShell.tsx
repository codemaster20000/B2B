import type { ReactNode } from "react";
import { Brand } from "./Brand";
import { Navigation } from "./Navigation";
import { Pill } from "./Pill";

type PageShellProps = {
  badge: string;
  children: ReactNode;
};

export function PageShell({ badge, children }: PageShellProps) {
  return (
    <main>
      <div className="page-shell">
        <header className="topbar">
          <Brand />
          <Navigation />
          <Pill>{badge}</Pill>
        </header>

        {children}
      </div>
    </main>
  );
}
