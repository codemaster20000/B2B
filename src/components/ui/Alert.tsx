import type { ReactNode } from "react";

type AlertProps = {
  children: ReactNode;
  tone?: "success" | "warning" | "danger";
};

export function Alert({ children, tone = "success" }: AlertProps) {
  return <div className={`alert alert-${tone}`} role={tone === "danger" ? "alert" : "status"}>{children}</div>;
}
