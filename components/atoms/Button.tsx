import {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

const VARIANT_STYLES: Record<Variant, string> = {
  primary:
    "bg-harbor-600 text-white hover:bg-harbor-700 active:bg-harbor-900",
  secondary:
    "bg-white text-harbor-600 border border-harbor-600 hover:bg-harbor-50",
  ghost: "bg-transparent text-harbor-600 hover:bg-harbor-50",
};

const SIZE_STYLES: Record<Size, string> = {
  sm: "text-sm px-3 py-1.5 gap-1.5",
  md: "text-base px-5 py-2.5 gap-2",
  lg: "text-lg px-7 py-3.5 gap-2.5",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
};

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { as?: "button" };

type ButtonAsAnchor = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { as: "a" };

type ButtonProps = ButtonAsButton | ButtonAsAnchor;

/**
 * ATOM: Button
 *
 * Usage: any primary/secondary call-to-action ("Explore Bolinao", "Plan
 * your visit"). Renders as a <button> by default; pass `as="a" href="..."`
 * to render an anchor that looks identical (e.g. for the hero CTA that
 * links to #attractions).
 *
 * Responsive logic: buttons don't reflow by breakpoint — they inherit
 * whatever width their container gives them. On mobile, hero/section CTAs
 * are typically stretched to full width by the parent (`w-full sm:w-auto`)
 * rather than the Button atom itself, keeping the atom context-agnostic.
 *
 * Accessibility: minimum 44×44px hit target at `md`/`lg` sizes, visible
 * focus ring (see globals.css), and `disabled` styling that still meets
 * 3:1 non-text contrast.
 */
export default function Button({
  as = "button",
  variant = "primary",
  size = "md",
  icon,
  className = "",
  children,
  ...props
}: ButtonProps) {
  const sharedClassName = [
    "inline-flex items-center justify-center rounded-full font-semibold",
    "transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed",
    VARIANT_STYLES[variant],
    SIZE_STYLES[size],
    className,
  ].join(" ");

  if (as === "a") {
    return (
      <a
        className={sharedClassName}
        {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {icon}
        {children}
      </a>
    );
  }

  return (
    <button
      className={sharedClassName}
      {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {icon}
      {children}
    </button>
  );
}
