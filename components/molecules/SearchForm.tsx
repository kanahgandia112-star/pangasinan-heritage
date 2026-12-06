"use client";

import { useState } from "react";
import Icon from "@/components/atoms/Icon";

/**
 * MOLECULE: SearchForm
 *
 * Composition: a visually-hidden `<label>` (accessibility requires a real
 * label even when the design only shows a placeholder/icon) + `<input>` +
 * an icon-only submit Button-equivalent.
 *
 * Usage: header utility search ("find a heritage site or town") and the
 * Travel Guide page's filter bar. Takes an `onSearch` callback so the
 * parent page decides what searching actually does (client-side filter vs.
 * navigation) — the molecule itself has no routing or data logic.
 *
 * Responsive logic: full-width on mobile (`w-full`), constrained to a
 * fixed max-width once there's room at `sm:` and up, so it never stretches
 * awkwardly across a wide desktop header.
 *
 * Accessibility: labelled input (not just a placeholder, which disappears
 * on focus and isn't reliably announced), `role="search"` on the wrapper,
 * and a submit button with an accessible name via the Icon atom's `label`.
 */
export default function SearchForm({
  onSearch,
  placeholder = "Search a site or town…",
}: {
  onSearch?: (query: string) => void;
  placeholder?: string;
}) {
  const [query, setQuery] = useState("");

  return (
    <form
      role="search"
      className="flex w-full max-w-sm items-center gap-2 rounded-full border border-harbor-100 bg-white px-4 py-2 shadow-sm"
      onSubmit={(e) => {
        e.preventDefault();
        onSearch?.(query);
      }}
    >
      <label htmlFor="heritage-search" className="sr-only">
        Search heritage sites
      </label>
      <input
        id="heritage-search"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        className="w-full border-0 bg-transparent text-sm text-ink placeholder:text-mist focus:outline-none"
      />
      <button
        type="submit"
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-harbor-600 hover:bg-harbor-50"
      >
        <Icon name="Search" size="sm" label="Search" />
      </button>
    </form>
  );
}
