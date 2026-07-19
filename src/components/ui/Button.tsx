import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: "primary" | "secondary" | "danger";
};

export function Button({ children, className = "", type = "button", variant = "primary", ...props }: ButtonProps) {
  return (
    <button className={`button ${variant} ${className}`.trim()} type={type} {...props}>
      {children}
    </button>
  );
}
