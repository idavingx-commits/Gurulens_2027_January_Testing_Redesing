import type { Metadata } from "next";
import Link from "next/link";

import { LensyPreview } from "@/components/marketing/LensyPreview";
import { VideoPlaceholder } from "@/components/marketing/VideoPlaceholder";

export const metadata: Metadata = {
  title: "Lens AI · Coming Soon",
  description: "Lensy is the GuruLens study companion. The AI feature is not available yet.",
  alternates: { canonical: "/lens" },
};

export default function LensPage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 pt-4 pb-16 sm:px-6">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="eyebrow">Coming Soon</p>
          <h1 className="display-title mt-3 text-4xl sm:text-6xl">Lens AI, guided by Lensy</h1>
          <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-ink-700">
            GuruLens does not currently offer an AI tutor or assistant. Lensy is an original
            GuruLens character for that future feature, and the page stays labelled Coming Soon until
            the assistant is actually available.
          </p>
          <p lang="si" className="font-si mt-3 text-[15px] leading-[1.9] font-semibold text-ink-700">
            Lens AI තවම ලබා ගත නොහැක. එය Coming Soon ලෙස සලකුණු කර ඇත.
          </p>
          <Link href="/explore" className="mt-6 inline-flex h-12 items-center rounded-full bg-brand-600 px-6 text-sm font-bold text-white">
            Explore teachers instead
          </Link>
        </div>
        <LensyPreview />
      </div>

      <div className="mt-12">
        <VideoPlaceholder
          title="Lensy motion preview"
          caption="A silent original character preview. No generated footage and no third-party character art."
          posterSrc="/media/placeholders/lensy-motion.svg"
          videoSrc="/media/video/lensy-motion.mp4"
        />
      </div>
    </div>
  );
}
