import React, { useMemo, useState } from "react";
import { PROPERTYLISTINGSAMPLE, HERO_BG } from "@/constants";
import Pill from "@/components/common/Pill";
import PropertyCard from "@/components/common/PropertyCard";

const FILTERS = ["Top Villa", "Self Checkin", "Beachfront", "Pool", "Pet Friendly", "City Center"];

export default function Home() {
  const [activeFilter, setActiveFilter] = useState<string | null>(null);

  const filtered = useMemo(() => {
    if (!activeFilter) return PROPERTYLISTINGSAMPLE;
    const f = activeFilter.toLowerCase();
    return PROPERTYLISTINGSAMPLE.filter((p) => p.category.join(" ").toLowerCase().includes(f));
  }, [activeFilter]);

  return (
    <div>
      {/* Hero */}
      <section
        className="relative bg-cover bg-center text-white"
        style={{ backgroundImage: `url(${HERO_BG})` }}
        aria-label="Hero background"
      >
        <div className="bg-black/40">
          <div className="container mx-auto px-4 py-24">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold">Find your favorite place here!</h1>
            <p className="mt-4 text-lg max-w-2xl">The best prices for over 2 million properties worldwide.</p>
            <div className="mt-6">
              <a href="#listing" className="inline-block bg-white text-black px-6 py-3 rounded font-medium">Browse listings</a>
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="container mx-auto px-4 py-6">
        <div className="flex gap-3 flex-wrap">
          <Pill label="All" active={!activeFilter} onClick={() => setActiveFilter(null)} />
          {FILTERS.map((f) => (
            <Pill key={f} label={f} active={activeFilter === f} onClick={() => setActiveFilter(f)} />
          ))}
        </div>
      </section>

      {/* Listing grid */}
      <section id="listing" className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p) => (
            <PropertyCard key={p.name} property={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
