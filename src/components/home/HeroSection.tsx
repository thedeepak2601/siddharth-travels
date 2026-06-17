"use client";

import { SearchWidget } from "./SearchWidget";

export function HeroSection() {
  return (
    <section className="border-b border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl">
        <SearchWidget />
      </div>
    </section>
  );
}

export function StatsSection() {
  return null;
}
