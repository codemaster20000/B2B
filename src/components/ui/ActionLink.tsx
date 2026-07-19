import type { ReactNode } from "react";

type ActionLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
};

export function ActionLink({ href, children, variant = "secondary" }: ActionLinkProps) {
  return (
    <a className={`button ${variant}`} href={href}>
      {children}
    </a>
  );
}
