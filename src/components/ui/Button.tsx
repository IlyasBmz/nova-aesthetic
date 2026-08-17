import type { ComponentProps } from "react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "inverse";
export type ButtonSize = "md" | "lg";

const base =
  "group inline-flex items-center justify-center gap-2 whitespace-nowrap font-sans text-xs font-semibold uppercase tracking-[0.14em] transition-all duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-blush text-ink border border-blush hover:bg-rose hover:border-rose",
  secondary:
    "bg-blush-soft text-ink border border-blush-soft hover:bg-blush hover:border-blush",
  outline:
    "bg-transparent text-ink border border-rose-deep/60 hover:border-rose-deep hover:bg-blush",
  ghost:
    "bg-transparent text-ink border border-transparent hover:border-hairline hover:text-rose-deep",
  inverse:
    "bg-white text-ink border border-white hover:bg-ink hover:text-white hover:border-ink",
};

const sizes: Record<ButtonSize, string> = {
  md: "px-6 py-3.5",
  lg: "px-8 py-4.5 text-[13px]",
};

export function buttonVariants({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  return cn(base, variants[variant], sizes[size], className);
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function Button({
  variant,
  size,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button className={buttonVariants({ variant, size, className })} {...props}>
      {children}
    </button>
  );
}

interface ButtonLinkProps extends Omit<ComponentProps<typeof Link>, "className"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

export function ButtonLink({
  variant,
  size,
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link className={buttonVariants({ variant, size, className })} {...props}>
      {children}
    </Link>
  );
}

interface ExternalButtonLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function ExternalButtonLink({
  variant,
  size,
  className,
  children,
  ...props
}: ExternalButtonLinkProps) {
  return (
    <a className={buttonVariants({ variant, size, className })} {...props}>
      {children}
    </a>
  );
}
