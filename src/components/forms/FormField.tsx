import { cn } from "@/lib/utils";

interface BaseProps {
  label: string;
  name: string;
  error?: string;
  required?: boolean;
  className?: string;
}

const fieldClasses =
  "w-full border border-hairline bg-white px-4 py-3 text-sm text-ink placeholder:text-taupe/60 transition-colors focus:border-rose-deep focus:outline-none";

export function TextField({
  label,
  name,
  error,
  required,
  className,
  ...props
}: BaseProps & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={name} className="text-xs font-semibold uppercase tracking-[0.08em] text-ink">
        {label}
        {required ? <span className="text-rose-deep"> *</span> : null}
      </label>
      <input
        id={name}
        name={name}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className={fieldClasses}
        {...props}
      />
      {error ? (
        <p id={`${name}-error`} className="text-xs text-rose-deep">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function SelectField({
  label,
  name,
  error,
  required,
  className,
  children,
  ...props
}: BaseProps & React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={name} className="text-xs font-semibold uppercase tracking-[0.08em] text-ink">
        {label}
        {required ? <span className="text-rose-deep"> *</span> : null}
      </label>
      <select
        id={name}
        name={name}
        required={required}
        aria-invalid={Boolean(error)}
        className={cn(fieldClasses, "appearance-none")}
        {...props}
      >
        {children}
      </select>
    </div>
  );
}

export function TextareaField({
  label,
  name,
  error,
  required,
  className,
  ...props
}: BaseProps & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={name} className="text-xs font-semibold uppercase tracking-[0.08em] text-ink">
        {label}
        {required ? <span className="text-rose-deep"> *</span> : null}
      </label>
      <textarea
        id={name}
        name={name}
        required={required}
        aria-invalid={Boolean(error)}
        rows={5}
        className={cn(fieldClasses, "resize-none")}
        {...props}
      />
    </div>
  );
}
