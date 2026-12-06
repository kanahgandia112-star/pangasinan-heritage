import Image from "@/components/atoms/Image";
import Icon from "@/components/atoms/Icon";
import Typography from "@/components/atoms/Typography";
import type { HeritageSite } from "@/lib/data";

/**
 * MOLECULE: HeritageCard
 *
 * Composition: Image atom + Icon atom (in a circular badge) + Typography
 * atoms (h3 title + small-body description).
 *
 * Usage: The Heritage Card is used exclusively for displaying tourist-site
 * previews inside a responsive heritage-site grid (see HeritageGrid). It is
 * not used as a standalone hero or a list-row layout — for those, compose
 * the same atoms differently rather than overloading this molecule.
 *
 * Responsive logic: the card itself is a single-column flex layout at every
 * breakpoint (image on top, text below) — it's the *grid* (organism) that
 * changes column count by breakpoint, not the card. This keeps the card
 * reusable inside a 1-, 2-, 3-, or 5-column context without modification.
 * The image uses a fixed 4:3 aspect ratio via `aspect-[4/3]` so cards stay
 * visually aligned in a grid regardless of the source photo's dimensions.
 */
export default function HeritageCard({ site }: { site: HeritageSite }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-card bg-white shadow-card">
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image
          src={site.image}
          alt={`${site.name} in ${site.town}, Pangasinan`}
          fill
          sizes="(min-width: 1024px) 20vw, (min-width: 640px) 45vw, 90vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span
          className="absolute -bottom-4 left-4 flex h-9 w-9 items-center justify-center
                     rounded-full bg-harbor-600 text-white shadow-card"
          aria-hidden="true"
        >
          <Icon name={site.icon} size="sm" />
        </span>
      </div>
      <div className="flex flex-col gap-1 px-4 pb-4 pt-6">
        <Typography variant="h3" className="text-harbor-600">
          {site.name}
        </Typography>
        <Typography variant="small">{site.description}</Typography>
      </div>
    </article>
  );
}
