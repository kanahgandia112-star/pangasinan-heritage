import { icons, LucideProps } from "lucide-react";

export type IconName = keyof typeof icons;

const SIZE_MAP = { sm: 16, md: 20, lg: 28 } as const;

/**
 * ATOM: Icon
 *
 * Usage: any small pictogram — nav markers, "why visit" bullets, card
 * category badges. Wraps lucide-react so every icon in the product shares
 * one stroke weight and one size scale, and so the underlying icon set can
 * be swapped later without touching call sites.
 *
 * Responsive logic: icons are intrinsically sized (SVG), so they never
 * need per-breakpoint rules; only their *container* (e.g. the circular
 * badge in HeritageCard) changes across screen sizes.
 *
 * Accessibility: decorative by default (`aria-hidden`). Pass a `label` when
 * the icon is the *only* content of an interactive control (e.g. an
 * icon-only button) so screen readers get an accessible name.
 */
export default function Icon({
  name,
  size = "md",
  label,
  className = "",
  ...props
}: {
  name: IconName;
  size?: keyof typeof SIZE_MAP;
  label?: string;
  className?: string;
} & Omit<LucideProps, "size">) {
  const LucideIcon = icons[name];
  return (
    <LucideIcon
      size={SIZE_MAP[size]}
      className={className}
      strokeWidth={2}
      aria-hidden={label ? undefined : true}
      role={label ? "img" : undefined}
      aria-label={label}
      {...props}
    />
  );
}
