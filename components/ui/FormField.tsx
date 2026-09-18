"use client";

import { ChevronDown } from "lucide-react";
import { useId, type ComponentProps, type ReactNode } from "react";
import { cx } from "@/lib/cx";

/**
 * Form controls (MASTER §9.11). Each one owns its label, hint and error so the
 * wiring (for/id, aria-describedby, aria-invalid, role="alert") cannot be
 * forgotten at a call site. Styles are the global .field* classes. In React 19
 * `ref` is a plain prop, so RHF's `register()` spreads straight onto these.
 */

type FieldChrome = {
  label: string;
  hint?: string;
  error?: string;
  className?: string;
};

function useFieldIds(id: string | undefined, hint?: string, error?: string) {
  const generated = useId();
  const controlId = id ?? generated;
  const hintId = hint ? `${controlId}-hint` : undefined;
  const errorId = error ? `${controlId}-error` : undefined;
  return {
    controlId,
    hintId,
    errorId,
    describedBy: [hintId, errorId].filter(Boolean).join(" ") || undefined,
  };
}

function Chrome({
  controlId,
  label,
  hint,
  hintId,
  error,
  errorId,
  className,
  children,
}: FieldChrome & { controlId: string; hintId?: string; errorId?: string; children: ReactNode }) {
  return (
    <div className={cx("field", className)}>
      <label className="field__label value" htmlFor={controlId}>
        {label}
      </label>
      {children}
      {hint ? (
        <p id={hintId} className="field__hint caption">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className="field__error" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

type InputProps = FieldChrome & Omit<ComponentProps<"input">, "className" | "id"> & { id?: string };

export function FormField({ label, hint, error, className, id, ...input }: InputProps) {
  const ids = useFieldIds(id, hint, error);
  return (
    <Chrome
      controlId={ids.controlId}
      label={label}
      hint={hint}
      hintId={ids.hintId}
      error={error}
      errorId={ids.errorId}
      className={className}
    >
      <input
        id={ids.controlId}
        className="field__control"
        aria-invalid={error ? true : undefined}
        aria-describedby={ids.describedBy}
        {...input}
      />
    </Chrome>
  );
}

type TextareaProps = FieldChrome &
  Omit<ComponentProps<"textarea">, "className" | "id"> & { id?: string };

export function FormTextarea({ label, hint, error, className, id, ...textarea }: TextareaProps) {
  const ids = useFieldIds(id, hint, error);
  return (
    <Chrome
      controlId={ids.controlId}
      label={label}
      hint={hint}
      hintId={ids.hintId}
      error={error}
      errorId={ids.errorId}
      className={className}
    >
      <textarea
        id={ids.controlId}
        className="field__control"
        aria-invalid={error ? true : undefined}
        aria-describedby={ids.describedBy}
        {...textarea}
      />
    </Chrome>
  );
}

type SelectProps = FieldChrome &
  Omit<ComponentProps<"select">, "className" | "id"> & {
    id?: string;
    options: ReadonlyArray<{ value: string; label: string }>;
    /** Disabled first option shown while nothing is chosen. */
    placeholder?: string;
  };

export function FormSelect({
  label,
  hint,
  error,
  className,
  id,
  options,
  placeholder = "Choose one",
  ...select
}: SelectProps) {
  const ids = useFieldIds(id, hint, error);
  return (
    <Chrome
      controlId={ids.controlId}
      label={label}
      hint={hint}
      hintId={ids.hintId}
      error={error}
      errorId={ids.errorId}
      className={className}
    >
      <div className="field__select">
        <select
          id={ids.controlId}
          className="field__control"
          aria-invalid={error ? true : undefined}
          aria-describedby={ids.describedBy}
          {...select}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown size={16} strokeWidth={1.5} className="field__select-icon" aria-hidden="true" />
      </div>
    </Chrome>
  );
}

type CheckboxProps = Omit<FieldChrome, "label" | "hint"> &
  Omit<ComponentProps<"input">, "className" | "id" | "type"> & {
    id?: string;
    /** The consent sentence; rendered as the label so the whole line is the 44px target. */
    label: ReactNode;
  };

export function FormCheckbox({ label, error, className, id, ...input }: CheckboxProps) {
  const ids = useFieldIds(id, undefined, error);
  return (
    <div className={cx("field", className)}>
      <label className="field__check" htmlFor={ids.controlId}>
        <input
          id={ids.controlId}
          type="checkbox"
          aria-invalid={error ? true : undefined}
          aria-describedby={ids.describedBy}
          {...input}
        />
        <span>{label}</span>
      </label>
      {error ? (
        <p id={ids.errorId} className="field__error" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

type HoneypotProps = Omit<ComponentProps<"input">, "className" | "type" | "tabIndex" | "autoComplete">;

/**
 * Off-canvas trap for bots (MASTER §9.11). Hidden from AT and the tab order;
 * `.field--honeypot` keeps it in the DOM so scripted fillers still find it.
 */
export function Honeypot(props: HoneypotProps) {
  const id = useId();
  return (
    <div className="field--honeypot" aria-hidden="true">
      <label htmlFor={id}>Website</label>
      <input id={id} type="text" tabIndex={-1} autoComplete="off" {...props} />
    </div>
  );
}
