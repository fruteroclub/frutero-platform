import { useId, type InputHTMLAttributes } from "react";
import { cx } from "./cx";

export type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  hint?: string;
  /** What is wrong and how to fix it. Its presence marks the field as invalid. */
  error?: string;
};

export function TextField({ label, hint, error, id, className, ...props }: TextFieldProps) {
  const auto = useId();
  const field = id ?? auto;
  const describedBy = [hint && `${field}-hint`, error && `${field}-error`].filter(Boolean).join(" ");
  return (
    <div className={cx("fc-field", className)}>
      <label htmlFor={field}>{label}</label>
      {hint && <p id={`${field}-hint`} className="fc-field-hint">{hint}</p>}
      <input type="text" {...props} id={field} aria-invalid={error ? true : undefined} aria-describedby={describedBy || undefined} />
      {error && (
        <p id={`${field}-error`} className="fc-field-error">
          <svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="8" /><path d="M8 4v5M8 11.5v.5" /></svg>
          {error}
        </p>
      )}
    </div>
  );
}
