import type { Metadata } from "next";

import { DistrictMap } from "@/components/map/DistrictMap";
import { getDistrictTeacherCounts } from "@/lib/data";

export const metadata: Metadata = {
  title: "District map",
  description: "Explore GuruLens teachers across all 25 Sri Lankan districts.",
  alternates: { canonical: "/map" },
};

export default async function MapPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const rawDistrict = sp.district;
  const selectedSlug = (Array.isArray(rawDistrict) ? rawDistrict[0] : rawDistrict)?.trim() || undefined;

  let districts: Awaited<ReturnType<typeof getDistrictTeacherCounts>> = [];
  let error: string | null = null;
  try {
    districts = await getDistrictTeacherCounts();
  } catch {
    error = "District teacher counts could not be loaded.";
  }

  return (
    <div className="mx-auto w-full max-w-7xl px-4 pt-3 pb-[calc(8.5rem+env(safe-area-inset-bottom))] sm:px-6 lg:pt-4 lg:pb-16">
      <p className="eyebrow">Discovery</p>
      <h1 className="display-title mt-2 text-[2rem] sm:text-5xl">Find teachers by district</h1>
      <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-ink-700 sm:mt-3 sm:text-[15px]">
        Select any of the 25 districts. The lists and map use public teacher profiles only.
      </p>
      <div className="mt-4 lg:mt-10">
        <DistrictMap districts={districts} selectedSlug={selectedSlug} error={error} />
      </div>
    </div>
  );
}
