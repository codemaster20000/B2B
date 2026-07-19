import type { InputHTMLAttributes, ReactNode } from "react";

type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  children: ReactNode;
};

export function Checkbox({ children, className = "", id, ...props }: CheckboxProps) {
  return (
    <label className={`checkbox ${className}`.trim()} htmlFor={id}>
      <input id={id} type="checkbox" {...props} />
      <span>{children}</span>
    </label>
  );
}
