import NextImage from "next/image";

/**
 * ATOM: Image
 *
 * Usage: every photo on the site (hero backdrop, attraction cards,
 * gallery). A thin wrapper around next/image that (a) makes `alt` a
 * required prop — there is no way to render this atom without describing
 * the image — and (b) defaults to lazy-loading so a phone on 3G only
 * downloads images as they scroll into view.
 *
 * Responsive logic: `sizes` should describe how much of the viewport the
 * image occupies at each breakpoint (e.g. a 3-up grid on desktop but a
 * single column on mobile) so the browser requests an appropriately-sized
 * file instead of always downloading the largest variant. Callers pass
 * `fill` + a `sizes` string for cards; the hero passes explicit width/
 * height with `priority` since it's the largest above-the-fold asset.
 *
 * Accessibility: purely decorative images should be composed at the call
 * site with `alt=""` explicitly (never omitted) so intent is clear.
 */
export default function Image({
  priority = false,
  className = "",
  ...props
}: React.ComponentProps<typeof NextImage>) {
  return (
    <NextImage
      loading={priority ? undefined : "lazy"}
      priority={priority}
      className={className}
      {...props}
    />
  );
}
