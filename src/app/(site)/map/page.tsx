import type { Metadata } from "next";

import { DistrictMap } from "@/components/map/DistrictMap";
import { getDistrictTeacherCounts } from "@/lib/data";

export const metadata: Metadata = {
  title: "District map",
  description: "Explore GuruLens teachers across all 25 Sri Lankan districts.",
  alternates: { canonical: "/map" },
};

export default async function MapPage() {
  let districts: Awaited<ReturnType<typeof getDistrictTeacherCounts>> = [];
  let error: string | null = null;
  try {
    districts = await getDistrictTeacherCounts();
  } catch {
    error = "District teacher counts could not be loaded.";
  }

  return (
    <div className="mx-auto w-full max-w-7xl px-4 pt-4 pb-28 sm:px-6 lg:pb-16">
      <p className="eyebrow">Discovery</p>
      <h1 className="display-title mt-2 text-4xl sm:text-5xl">Find teachers by district</h1>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink-500">
        Select any of the 25 districts. The lists and map use public teacher profiles only.
      </p>
      <div className="mt-10">
        <DistrictMap districts={districts} error={error} />
      </div>
    </div>
  );
}
