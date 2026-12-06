"use client";

/**
 * MOLECULE: NavigationItem
 *
 * Composition: a single `<a>` (atom-level element, styled inline since a
 * bare link doesn't warrant its own atom) plus active-state logic.
 *
 * Usage: exclusively inside HeaderNavigation, once per top-level nav entry.
 *
 * Responsive logic: identical markup at every breakpoint — HeaderNavigation
 * is what decides whether these render in a horizontal bar (desktop) or a
 * stacked mobile menu; the item itself doesn't know which context it's in.
 *
 * Accessibility: sets `aria-current="page"` on the active item so screen
 * readers announce it, not just a color change that's invisible to them.
 */
export default function NavigationItem({
  label,
  href,
  active = false,
  onClick,
}: {
  label: string;
  href: string;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={[
        "relative py-2 text-sm font-semibold transition-colors",
        active ? "text-harbor-600" : "text-ink hover:text-harbor-600",
        // underline mark, matches the reference design's active-tab style
        active
          ? "after:absolute after:-bottom-[1px] after:left-0 after:h-[2px] after:w-full after:bg-sunrise"
          : "",
      ].join(" ")}
    >
      {label}
    </a>
  );
}
