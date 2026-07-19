import type { ReactNode } from "react";
import { Brand } from "./Brand";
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
          <Pill>{badge}</Pill>
        </header>

        {children}
      </div>
    </main>
  );
}
