import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { ExploreFilters } from "@/components/explore/ExploreFilters";
import { DistrictMap, DistrictMapSkeleton } from "@/components/map/DistrictMap";
import { TeacherCard } from "@/components/teacher/TeacherCard";
import { Icon } from "@/components/ui/icons";
import { EmptyState } from "@/components/ui/primitives";
import { getDistrictTeacherCounts, getTaxonomy, getTeacherCards } from "@/lib/data";

export const metadata: Metadata = {
  alternates: { canonical: "/explore" },
  title: "Explore teachers",
  description:
    "Search and compare teachers across Sri Lanka by subject, grade, district, language and teaching mode.",
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;
type SortKey = "trust" | "rating" | "reviews" | "new";
const SORTS: readonly SortKey[] = ["trust", "rating", "reviews", "new"];

export default async function ExplorePage({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const one = (k: string) => {
    const v = sp[k];
    return Array.isArray(v) ? v[0] : v;
  };

  const sortRaw = one("sort");
  const sort: SortKey = SORTS.includes(sortRaw as SortKey) ? (sortRaw as SortKey) : "trust";

  let teachers: Awaited<ReturnType<typeof getTeacherCards>>["teachers"] = [];
  let total = 0;
  let taxonomy: Awaited<ReturnType<typeof getTaxonomy>> | null = null;
  let districtCounts: Awaited<ReturnType<typeof getDistrictTeacherCounts>> = [];
  let loadError: string | null = null;

  try {
    const [cards, tax, counts] = await Promise.all([
      getTeacherCards({
        q: one("q"),
        subject: one("subject"),
        district: one("district"),
        grade: one("grade"),
        language: one("language"),
        mode: one("mode"),
        verifiedOnly: one("verified") === "1",
        sort,
        limit: 24,
      }),
      getTaxonomy(),
      getDistrictTeacherCounts(),
    ]);
    teachers = cards.teachers;
    total = cards.total;
    taxonomy = tax;
    districtCounts = counts;
  } catch {
    loadError = "Teacher discovery could not be loaded. Try again in a moment.";
  }

  const subjectName = taxonomy?.subjects.find((s) => s.slug === one("subject"))?.name;
  const districtName = taxonomy?.districts.find((d) => d.slug === one("district"))?.name;
  const heading = subjectName
    ? `${subjectName} teachers${districtName ? ` in ${districtName}` : ""}`
    : districtName
      ? `Teachers in ${districtName}`
      : "Explore teachers";

  return (
    <div className="mx-auto w-full max-w-7xl px-4 pt-4 pb-28 sm:px-6 lg:pb-16">
      <p className="eyebrow">Directory</p>
      <h1 className="display-title mt-2 text-4xl sm:text-5xl">{heading}</h1>
      <p className="mt-3 max-w-2xl text-[15px] text-ink-700">
        {loadError
          ? loadError
          : total > 0
            ? `${total} teacher${total === 1 ? "" : "s"} found. Ranked from verified reviews, not paid placement.`
            : "No teachers matched these filters."}
      </p>

      <div className="mt-8" id="results">
        {teachers.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {teachers.map((teacher) => (
              <TeacherCard key={teacher.profileId} teacher={teacher} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon="search"
            title={one("district") ? "No public teachers in this district yet" : "No teachers matched your filters"}
            description="Try another district or clear a filter. Counts only include public teacher profiles."
            action={
              <Link
                href="/explore"
                className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-5 py-2.5 text-[13px] font-bold text-white"
              >
                <Icon name="rotate-ccw" size={14} />
                Reset filters
              </Link>
            }
          />
        )}
      </div>

      {taxonomy ? (
        <div className="mt-8">
          <ExploreFilters
            subjects={taxonomy.subjects.map((s) => ({ slug: s.slug, name: s.name }))}
            districts={taxonomy.districts.map((d) => ({ slug: d.slug, name: `${d.name} (${d.province})` }))}
            grades={taxonomy.grades.map((g) => ({ slug: g.slug, name: g.name }))}
            languages={taxonomy.languages.map((l) => ({ slug: l.slug, name: l.name }))}
          />
        </div>
      ) : null}

      <div className="mt-12">
        <p className="eyebrow">Districts</p>
        <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-ink-900">Filter by map</h2>
        <div className="mt-6">
          {loadError ? (
            <DistrictMap districts={[]} error={loadError} />
          ) : (
            <Suspense fallback={<DistrictMapSkeleton />}>
              <DistrictMap districts={districtCounts} selectedSlug={one("district")} />
            </Suspense>
          )}
        </div>
      </div>
    </div>
  );
}
