/**
 * ATOM: Color Tokens
 *
 * The tokens themselves are defined once, in `tailwind.config.ts`, so every
 * component consumes them as Tailwind utility classes (`bg-harbor-600`,
 * `text-lagoon-600`, etc.) rather than importing hex values directly. This
 * file exists for two things: (1) a plain-JS export for the rare case a
 * token is needed outside Tailwind (e.g. a meta theme-color tag), and
 * (2) a rendered swatch you can drop on a docs/style-guide page.
 */
export const colorTokens = {
  harbor: "#0B3B5C", // primary — header, nav, CTAs
  harborDark: "#082B44",
  lagoon: "#1D9FCB", // secondary — links, icon fills, active states
  sunrise: "#F5A623", // accent — reserved for CTA underline / focus states
  ink: "#122630", // body text
  mist: "#5B6B76", // muted text
  sand: "#F7F9FA", // page background
} as const;

const SWATCHES: { name: string; hex: string; usage: string }[] = [
  { name: "Harbor", hex: colorTokens.harbor, usage: "Primary / nav / CTAs" },
  { name: "Lagoon", hex: colorTokens.lagoon, usage: "Links / icon fills" },
  { name: "Sunrise", hex: colorTokens.sunrise, usage: "Accent (sparingly)" },
  { name: "Ink", hex: colorTokens.ink, usage: "Body text" },
  { name: "Mist", hex: colorTokens.mist, usage: "Muted text" },
  { name: "Sand", hex: colorTokens.sand, usage: "Page background" },
];

/** Visual preview used by the Atomic Design System Manual (Deliverable 1.2). */
export default function ColorTokenSwatches() {
  return (
    <ul className="grid grid-cols-2 sm:grid-cols-3 gap-4" role="list">
      {SWATCHES.map((s) => (
        <li key={s.name} className="text-sm">
          <span
            className="block h-14 w-full rounded-card border border-black/5"
            style={{ backgroundColor: s.hex }}
            aria-hidden="true"
          />
          <span className="mt-2 block font-semibold text-ink">{s.name}</span>
          <span className="block text-mist">{s.hex} — {s.usage}</span>
        </li>
      ))}
    </ul>
  );
}
