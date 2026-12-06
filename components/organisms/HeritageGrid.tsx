import HeritageCard from "@/components/molecules/HeritageCard";
import type { HeritageSite } from "@/lib/data";

/**
 * ORGANISM: HeritageGrid
 *
 * Composition: a `<ul>` of HeritageCard molecules — this is the layer that
 * turns a flat data array into a page section (heading context is provided
 * by the caller, e.g. the "Explore Pangasinan" section on the homepage).
 *
 * Usage: homepage "Explore" section, and the full Attractions listing page.
 *
 * Responsive logic: CSS grid with a mobile-first column count that scales
 * up with viewport width:
 *  - default (≤639px): 1 column — cards stack full-width, image stays
 *    readable without shrinking below a legible size on a phone.
 *  - sm (≥640px): 2 columns — typical tablet-portrait / large-phone width.
 *  - lg (≥1024px): 3 columns.
 *  - xl (≥1280px): matches `site.length` up to 5, so a 5-item set (as in
 *    the reference design) lands one-per-column on a wide desktop instead
 *    of wrapping to a lonely second row.
 * Gaps also scale (`gap-4` → `sm:gap-6`) so cards don't feel cramped once
 * there's room.
 */
export default function HeritageGrid({ sites }: { sites: HeritageSite[] }) {
  return (
    <ul
      role="list"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-5"
    >
      {sites.map((site) => (
        <li key={site.slug}>
          <HeritageCard site={site} />
        </li>
      ))}
    </ul>
  );
}
