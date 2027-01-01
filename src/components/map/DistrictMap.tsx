"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import {
  DISTRICT_MAP_SOURCE,
  DISTRICT_MAP_VIEWBOX,
  DISTRICT_SHAPES,
} from "@/lib/district-shapes";
import { cn } from "@/lib/format";

export type DistrictCount = {
  slug: string;
  name: string;
  nameSi: string | null;
  province: string | null;
  teacherCount: number;
};

const SHORT_LABELS: Record<string, string> = {
  anuradhapura: "Anuradha.",
  batticaloa: "Batti.",
  colombo: "Colombo",
  gampaha: "Gampaha",
  kalutara: "Kalutara",
  kegalle: "Kegalle",
  kilinochchi: "Kilino.",
  kurunegala: "Kuruneg.",
  monaragala: "Monara.",
  mullaitivu: "Mullai.",
  "nuwara-eliya": "Nuwara",
  polonnaruwa: "Polonn.",
  trincomalee: "Trinco.",
  hambantota: "Hamban.",
};

const LABEL_SHIFT: Record<string, { dx: number; dy: number }> = {
  jaffna: { dx: 0, dy: 2 },
  kilinochchi: { dx: 8, dy: 4 },
  mullaitivu: { dx: 6, dy: 0 },
  mannar: { dx: -6, dy: 2 },
  vavuniya: { dx: 4, dy: 0 },
  puttalam: { dx: -8, dy: 0 },
  kurunegala: { dx: -4, dy: 2 },
  kandy: { dx: 2, dy: -2 },
  matale: { dx: 10, dy: -6 },
  badulla: { dx: 12, dy: 2 },
  ratnapura: { dx: 8, dy: 6 },
  monaragala: { dx: 8, dy: -4 },
  hambantota: { dx: 10, dy: 8 },
  gampaha: { dx: -28, dy: -2 },
  colombo: { dx: -30, dy: 2 },
  kalutara: { dx: -28, dy: 4 },
  kegalle: { dx: -8, dy: -8 },
  galle: { dx: -22, dy: 8 },
  matara: { dx: 0, dy: 16 },
  "nuwara-eliya": { dx: 26, dy: 10 },
};

// These names sit on top of neighbours at map size. They stay in the side lists
// and appear on the island only while that district is hovered, focused, or selected.
const CROWDED_LABELS = new Set([
  "colombo",
  "gampaha",
  "kalutara",
  "kegalle",
  "galle",
  "matara",
  "nuwara-eliya",
]);

export function DistrictMap({
  districts,
  selectedSlug,
  error,
  compact = false,
}: {
  districts: DistrictCount[];
  selectedSlug?: string;
  error?: string | null;
  compact?: boolean;
}) {
  const [active, setActive] = useState(selectedSlug ?? "");
  const [query, setQuery] = useState("");

  const bySlug = useMemo(() => new Map(districts.map((d) => [d.slug, d])), [districts]);
  const selected = active ? bySlug.get(active) : undefined;
  const filtered = districts.filter((d) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return d.name.toLowerCase().includes(q) || (d.nameSi ?? "").includes(query.trim());
  });

  if (error) {
    return (
      <div className="rounded-[28px] bg-white p-8 text-center shadow-sm ring-1 ring-ink-100" role="alert">
        <p className="text-lg font-bold text-ink-900">District map unavailable</p>
        <p className="mt-2 text-sm text-ink-500">{error}</p>
        <Link href="/explore" className="mt-5 inline-flex rounded-full bg-brand-600 px-5 py-2.5 text-sm font-bold text-white">
          Browse teachers instead
        </Link>
      </div>
    );
  }

  if (DISTRICT_SHAPES.length !== 25) {
    return (
      <div className="rounded-[28px] bg-white p-8 text-center shadow-sm ring-1 ring-ink-100" role="alert">
        <p className="text-lg font-bold text-ink-900">District boundaries did not load</p>
        <p className="mt-2 text-sm text-ink-500">The map needs all 25 district outlines before it can filter teachers.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-start">
      <div className="order-2 lg:order-1">
      <DistrictList
        title="Western to south"
        districts={filtered.filter((d) =>
          ["Western", "Southern", "Sabaragamuwa"].includes(d.province ?? ""),
        )}
        active={active}
        onActivate={setActive}
      />
      </div>

      <div className="order-1 rounded-[28px] bg-white p-3 shadow-sm ring-1 ring-ink-200 sm:p-6 lg:order-2">
        <div className="mb-2 flex flex-wrap items-end justify-between gap-2 sm:mb-4 sm:gap-3">
          <div>
            <p className="eyebrow">Sri Lanka</p>
            <h2 className="mt-1 text-xl font-extrabold tracking-tight text-ink-900 sm:text-2xl">25 districts</h2>
          </div>
          <label className="block min-w-[10rem] flex-1 sm:max-w-xs">
            <span className="sr-only">Filter districts</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Find a district"
              className="h-10 w-full rounded-full border border-ink-200 bg-ink-50 px-4 text-sm text-ink-800 sm:h-11"
            />
          </label>
        </div>

        <div className="rounded-[24px] bg-[#cfe6f8] px-2 py-1.5 sm:py-3">
        <svg
          viewBox={DISTRICT_MAP_VIEWBOX}
          role="img"
          aria-label="Map of Sri Lanka districts. Select a district to filter teachers."
          className={
            compact
              ? "mx-auto block h-[min(20vh,8.75rem)] w-auto max-w-full lg:h-[min(46vh,23.5rem)]"
              : "mx-auto block h-[min(26vh,11.25rem)] w-auto max-w-full lg:h-[min(42vh,23.5rem)]"
          }
        >
          {DISTRICT_SHAPES.map((shape) => {
            const row = bySlug.get(shape.slug);
            const count = row?.teacherCount ?? 0;
            const isActive = active === shape.slug;
            return (
              <path
                key={shape.slug}
                d={shape.path}
                tabIndex={0}
                role="button"
                aria-pressed={isActive}
                aria-label={`${shape.name}: ${count} teacher${count === 1 ? "" : "s"}`}
                data-active={isActive ? "true" : "false"}
                data-empty={count === 0 ? "true" : "false"}
                className="district-path"
                onMouseEnter={() => setActive(shape.slug)}
                onFocus={() => setActive(shape.slug)}
                onClick={() => setActive(shape.slug)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setActive(shape.slug);
                  }
                }}
              >
                <title>{`${shape.name}: ${count} teacher${count === 1 ? "" : "s"}`}</title>
              </path>
            );
          })}
          {DISTRICT_SHAPES.map((shape) => {
            const isActive = active === shape.slug;
            if (CROWDED_LABELS.has(shape.slug) && !isActive) return null;
            const shift = LABEL_SHIFT[shape.slug] ?? { dx: 0, dy: 0 };
            return (
              <text
                key={`${shape.slug}-label`}
                x={shape.cx + shift.dx}
                y={shape.cy + shift.dy}
                textAnchor="middle"
                dominantBaseline="middle"
                className="district-label"
                data-active={isActive ? "true" : "false"}
              >
                {isActive ? shape.name : (SHORT_LABELS[shape.slug] ?? shape.name)}
              </text>
            );
          })}
        </svg>
        </div>

        <div className="mt-2 rounded-2xl bg-brand-50 p-3 ring-1 ring-brand-100 sm:mt-4 sm:p-4" aria-live="polite">
          {selected ? (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-bold text-ink-900">
                  {selected.name}
                  {selected.nameSi ? (
                    <span lang="si" className="font-si ml-2 font-semibold text-ink-600">
                      {selected.nameSi}
                    </span>
                  ) : null}
                </p>
                <p className="mt-1 text-sm text-ink-700">
                  {selected.teacherCount === 0
                    ? "No public teachers currently list this district."
                    : `${selected.teacherCount} public teacher${selected.teacherCount === 1 ? "" : "s"} list this district.`}
                </p>
              </div>
              <Link
                href={`/explore?district=${selected.slug}`}
                className="inline-flex rounded-full bg-brand-600 px-4 py-2 text-[13px] font-bold text-white"
              >
                {selected.teacherCount === 0 ? "View empty results" : "Show these teachers"}
              </Link>
            </div>
          ) : (
            <p className="text-sm leading-snug text-ink-700">
              Select a district on the map, with the keyboard, or from the lists. Counts come from
              public teacher profiles only.
            </p>
          )}
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5 lg:hidden">
          {districts.map((district) => (
            <button
              key={district.slug}
              type="button"
              onClick={() => setActive(district.slug)}
              className={cn(
                "rounded-full px-2.5 py-1 text-[11px] font-bold",
                active === district.slug ? "bg-brand-600 text-white" : "bg-white text-ink-800 ring-1 ring-ink-200",
              )}
            >
              {district.name}
            </button>
          ))}
        </div>

        <p className="mt-3 text-[11px] leading-relaxed text-ink-600">
          Boundaries: {DISTRICT_MAP_SOURCE.attribution}. {DISTRICT_MAP_SOURCE.license}.
        </p>
      </div>

      <div className="order-3">
      <DistrictList
        title="North to east"
        districts={filtered.filter(
          (d) => !["Western", "Southern", "Sabaragamuwa"].includes(d.province ?? ""),
        )}
        active={active}
        onActivate={setActive}
      />
      </div>
    </div>
  );
}

function DistrictList({
  title,
  districts,
  active,
  onActivate,
}: {
  title: string;
  districts: DistrictCount[];
  active: string;
  onActivate: (slug: string) => void;
}) {
  return (
    <div>
      <p className="mb-3 text-xs font-bold tracking-widest text-ink-400 uppercase">{title}</p>
      {districts.length === 0 ? (
        <p className="rounded-2xl bg-white p-4 text-sm text-ink-500 ring-1 ring-ink-100">No districts match that search.</p>
      ) : (
        <ul className="space-y-1.5">
          {districts.map((district) => (
            <li key={district.slug}>
              <Link
                href={`/explore?district=${district.slug}`}
                onMouseEnter={() => onActivate(district.slug)}
                onFocus={() => onActivate(district.slug)}
                className={cn(
                  "flex items-center justify-between rounded-2xl px-3 py-2.5 text-sm transition-colors",
                  active === district.slug ? "bg-brand-600 text-white" : "bg-white text-ink-700 ring-1 ring-ink-100 hover:bg-brand-50",
                )}
              >
                <span className="font-semibold">{district.name}</span>
                <span className={cn("tabular-nums text-xs font-bold", active === district.slug ? "text-white/80" : "text-ink-400")}>
                  {district.teacherCount}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function DistrictMapSkeleton() {
  return (
    <div className="grid gap-6 lg:grid-cols-3" aria-busy="true" aria-live="polite">
      <div className="skeleton h-80 rounded-[28px]" />
      <div className="skeleton h-[32rem] rounded-[28px]" />
      <div className="skeleton h-80 rounded-[28px]" />
      <span className="sr-only">Loading district map</span>
    </div>
  );
}
