import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "outline" | "light" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "group/btn relative inline-flex select-none items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-semibold tracking-[-0.01em] transition-all duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-500 disabled:cursor-not-allowed disabled:opacity-60 aria-disabled:cursor-not-allowed aria-disabled:opacity-60";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-accent-500 text-navy-950 shadow-[0_14px_34px_-14px_rgba(242,147,58,0.8)] hover:-translate-y-0.5 hover:bg-accent-400 hover:shadow-[0_20px_42px_-14px_rgba(242,147,58,0.65)]",
  secondary:
    "border border-navy-900/15 bg-white/75 text-navy-900 shadow-[0_12px_30px_-22px_rgba(20,33,61,0.4)] backdrop-blur-md hover:-translate-y-0.5 hover:border-navy-900/30 hover:bg-white",
  outline:
    "border border-accent-500/45 bg-accent-500/10 text-accent-700 backdrop-blur-md hover:-translate-y-0.5 hover:border-accent-500/70 hover:bg-accent-500/16 hover:text-accent-800",
  light:
    "bg-navy-900 text-white shadow-[0_14px_34px_-18px_rgba(11,20,40,0.55)] hover:-translate-y-0.5 hover:bg-navy-800",
  ghost: "text-navy-700 hover:bg-navy-900/[0.06] hover:text-navy-950",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-10 px-4 text-[0.8125rem]",
  md: "h-12 px-6 text-sm",
  lg: "h-14 px-7 text-[0.9375rem]",
};

type CommonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
  icon?: ReactNode;
  iconMotion?: "x" | "diag" | "none";
};

type LinkButtonProps = CommonProps & {
  href: string;
  external?: boolean;
} & Omit<ComponentPropsWithoutRef<"a">, "href" | "className" | "children">;

type NativeButtonProps = CommonProps & {
  href?: undefined;
} & Omit<ComponentPropsWithoutRef<"button">, "className" | "children">;

export type ButtonProps = LinkButtonProps | NativeButtonProps;

export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    className,
    children,
    icon,
    iconMotion = "x",
    ...rest
  } = props;

  const classes = cn(base, variants[variant], sizes[size], className);
  const iconNode = icon ? (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center transition-transform duration-300",
        iconMotion === "x" && "group-hover/btn:translate-x-0.5",
        iconMotion === "diag" && "group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5",
      )}
    >
      {icon}
    </span>
  ) : null;

  const content = (
    <>
      <span>{children}</span>
      {iconNode}
    </>
  );

  if (typeof (rest as LinkButtonProps).href === "string") {
    const { href, external, ...anchorRest } = rest as LinkButtonProps;
    const isExternal =
      external || /^(https?:|mailto:|tel:)/i.test(href);

    if (isExternal) {
      return (
        <a
          href={href}
          className={classes}
          {...(href.startsWith("http")
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
          {...anchorRest}
        >
          {content}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} {...anchorRest}>
        {content}
      </Link>
    );
  }

  const buttonRest = rest as NativeButtonProps;
  return (
    <button className={classes} {...buttonRest}>
      {content}
    </button>
  );
}
