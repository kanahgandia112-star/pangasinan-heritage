"use client";

import { useState } from "react";
import Icon from "@/components/atoms/Icon";
import NavigationItem from "@/components/molecules/NavigationItem";
import SearchForm from "@/components/molecules/SearchForm";
import { navItems } from "@/lib/data";

/**
 * ORGANISM: HeaderNavigation
 *
 * Composition: brand mark (Icon + Typography-equivalent text, inlined
 * since it's a one-off lockup) + a row of NavigationItem molecules +
 * SearchForm molecule, wrapped in a sticky header.
 *
 * Usage: once per page, at the very top, on every page of the site.
 *
 * Responsive logic: this is the organism that owns the desktop/mobile
 * split that its child molecules stay agnostic to.
 *  - ≥1024px (lg): logo, horizontal nav row, and search all show in one
 *    line — matches the reference design's desktop header.
 *  - <1024px: nav items and search collapse into a slide-down panel
 *    toggled by a hamburger button, so the header stays a single compact
 *    row on a 360px phone instead of wrapping nav text awkwardly.
 * The breakpoint is a `lg:` prefix throughout so the exact pixel value
 * lives in one place (Tailwind's default lg = 1024px).
 *
 * Accessibility: the toggle button has `aria-expanded`/`aria-controls`
 * wired to the mobile panel, and the panel is a `<nav>` landmark with an
 * `aria-label` distinct from the desktop nav so assistive tech doesn't
 * announce two identically-named "navigation" regions at once.
 */
export default function HeaderNavigation() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-harbor-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-content items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a href="#home" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-sunrise text-white">
            <Icon name="Anchor" size="sm" />
          </span>
          <span className="font-display text-lg font-bold text-harbor-600">
            Pangasinan Heritage
          </span>
        </a>

        <nav
          className="hidden items-center gap-6 lg:flex"
          aria-label="Primary"
        >
          {navItems.map((item) => (
            <NavigationItem key={item.href} {...item} active={item.href === "#home"} />
          ))}
        </nav>

        <div className="hidden lg:block">
          <SearchForm />
        </div>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-full text-harbor-600 hover:bg-harbor-50 lg:hidden"
        >
          <Icon name={open ? "X" : "Menu"} label={open ? "Close menu" : "Open menu"} />
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="flex flex-col gap-4 border-t border-harbor-100 px-4 py-4 lg:hidden"
        >
          {navItems.map((item) => (
            <NavigationItem
              key={item.href}
              {...item}
              active={item.href === "#home"}
              onClick={() => setOpen(false)}
            />
          ))}
          <SearchForm />
        </nav>
      )}
    </header>
  );
}
