import { ElementType, ReactNode } from "react";

type Variant =
  | "display" // hero headline
  | "h1"
  | "h2" // section titles ("Explore Bolinao")
  | "h3" // card titles
  | "eyebrow" // small label above a headline
  | "body"
  | "small";

const VARIANT_STYLES: Record<Variant, string> = {
  display:
    "font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight",
  h1: "font-display font-bold text-3xl sm:text-4xl leading-tight",
  h2: "font-display font-bold text-2xl sm:text-3xl leading-tight",
  h3: "font-display font-semibold text-lg sm:text-xl leading-snug",
  eyebrow:
    "font-body font-semibold text-xs uppercase tracking-[0.2em] text-lagoon-600",
  body: "font-body text-base leading-relaxed text-ink",
  small: "font-body text-sm leading-relaxed text-mist",
};

// Sensible default HTML element per variant, so text is never wrapped in
// the wrong heading level just to get a certain look.
const DEFAULT_TAG: Record<Variant, ElementType> = {
  display: "h1",
  h1: "h1",
  h2: "h2",
  h3: "h3",
  eyebrow: "p",
  body: "p",
  small: "p",
};

/**
 * ATOM: Typography
 *
 * Usage: the single source for every text style on the site (headlines,
 * section titles, card titles, body copy, captions). Never apply raw
 * Tailwind font-size utilities directly in a page/molecule — reference a
 * Typography variant instead, so the type scale stays centrally editable.
 *
 * Responsive logic: each heading variant carries its own mobile → desktop
 * size ramp (e.g. `text-4xl sm:text-5xl lg:text-6xl`) so headlines that
 * are dramatic on desktop don't overflow a 360px phone screen.
 *
 * Accessibility: `as` lets a call site override the rendered tag (e.g. an
 * `h2`-styled heading that must legitimately be an `h3` for correct
 * document outline) without losing the visual style.
 */
export default function Typography({
  variant = "body",
  as,
  className = "",
  children,
}: {
  variant?: Variant;
  as?: ElementType;
  className?: string;
  children: ReactNode;
}) {
  const Component = as || DEFAULT_TAG[variant];
  return (
    <Component className={[VARIANT_STYLES[variant], className].join(" ")}>
      {children}
    </Component>
  );
}
