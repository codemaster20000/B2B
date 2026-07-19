import type { ReactNode } from "react";

type FormFieldProps = {
  children: ReactNode;
  label: string;
  htmlFor: string;
  hint?: string;
  error?: string;
};

export function FormField({ children, label, htmlFor, hint, error }: FormFieldProps) {
  const hintId = hint ? `${htmlFor}-hint` : undefined;
  const errorId = error ? `${htmlFor}-error` : undefined;

  return (
    <div className="form-field">
      <label htmlFor={htmlFor}>{label}</label>
      {children}
      {hint ? <p className="field-hint" id={hintId}>{hint}</p> : null}
      {error ? <p className="field-error" id={errorId} role="alert">{error}</p> : null}
    </div>
  );
}

export function getFieldDescribedBy(id: string, { hint, error }: Pick<FormFieldProps, "hint" | "error">) {
  return [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean).join(" ") || undefined;
}
