import type { Metadata } from "next";
import Link from "next/link";

import { LatestFromTeachers } from "@/components/home/latest-from-teachers";
import { SearchBar } from "@/components/layout/SearchBar";
import { DistrictMap } from "@/components/map/DistrictMap";
import { LensyPreview } from "@/components/marketing/LensyPreview";
import { VideoPlaceholder } from "@/components/marketing/VideoPlaceholder";
import { TeacherCard } from "@/components/teacher/TeacherCard";
import { getCurrentUser } from "@/lib/auth";
import {
  getDistrictTeacherCounts,
  getPlatformStats,
  getRecentPosts,
  getSubjectCounts,
  getTeacherCards,
  getTopReviews,
} from "@/lib/data";
import { APP_NAME, COMPANY_NAME } from "@/lib/constants";
import { truncate } from "@/lib/format";
import { SITE_URL, jsonLd } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "GuruLens — Find the Right Teacher in Sri Lanka | ගුරුවරු සොයන්න" },
  description:
    "GuruLens (gurulens.us) is Sri Lanka's teacher discovery platform. Find tuition teachers by subject, grade and district, read student reviews, watch lessons and take quizzes. සිංහල හා English.",
  alternates: { canonical: "/" },
};

const HOME_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: APP_NAME,
      alternateName: ["Guru Lens", "GuruLens Sri Lanka"],
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/brand/gurulens-icon-512.png`,
      parentOrganization: { "@type": "Organization", name: COMPANY_NAME },
      areaServed: { "@type": "Country", name: "Sri Lanka" },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: APP_NAME,
      url: `${SITE_URL}/`,
      inLanguage: ["en", "si"],
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

const FAQS = [
  {
    q: "Is GuruLens free?",
    a: "Yes. Browsing, following teachers, watching lessons and taking quizzes is free for students. Teacher listings are free at launch.",
  },
  {
    q: "What does the blue verified badge mean?",
    a: "The moderation team checks a teacher's qualifications and teaching background before granting the badge. It is a trust signal, not a guarantee of exam results.",
  },
  {
    q: "How do reviews stay honest?",
    a: "Only students who verified enrolment with the teacher's enrollment code can write a review.",
  },
  {
    q: "I'm a teacher — how do I join?",
    a: "Create a teacher account, add subjects, grades and districts, then request the verified badge from Teacher Studio.",
  },
];

export default async function HomePage() {
  const user = await getCurrentUser();
  const [{ teachers: topTeachers }, stats, subjects, recentPosts, topReviews, districtCounts] =
    await Promise.all([
      getTeacherCards({ sort: "trust", limit: 8 }),
      getPlatformStats(),
      getSubjectCounts(),
      getRecentPosts(5, user?.id ?? null),
      getTopReviews(6),
      getDistrictTeacherCounts(),
    ]);

  const popular = subjects
    .filter((s) => s.teacherCount > 0)
    .sort((a, b) => b.teacherCount - a.teacherCount)
    .slice(0, 8);

  const isEducator =
    user?.role === "teacher" || user?.role === "admin" || user?.role === "moderator";
  const teacherCta = isEducator
    ? { href: "/studio", label: "Open Teacher Studio" }
    : { href: "/register/teacher", label: "Become a teacher" };

  return (
    <div className="relative isolate">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(HOME_JSON_LD) }} />

      <section className="relative overflow-hidden bg-white">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-4 px-4 pt-2 pb-[calc(6.5rem+env(safe-area-inset-bottom))] sm:gap-8 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pt-10 lg:pb-24">
          <div>
            <p className="eyebrow">Sri Lanka&apos;s teacher platform</p>
            <h1 className="display-title mt-2 text-[clamp(1.9rem,7.4vw,5.4rem)] sm:mt-4">
              Find the teacher
              <span className="mt-1 block text-brand-600">who fits.</span>
            </h1>
            <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-ink-700 sm:mt-5 sm:text-[17px]">
              Compare public tuition profiles by subject, grade and district. Read reviews from
              enrolled students, then follow lessons, reels and quizzes.
            </p>
            <p lang="si" className="font-si mt-2 hidden max-w-xl text-[16px] leading-[1.9] font-semibold text-ink-700 sm:mt-3 sm:block">
              ඔබට ගැළපෙන ගුරුවරයා සොයාගන්න — තහවුරු කළ profiles, සැබෑ සිසු reviews, පාඩම් සහ quizzes එකම තැනකින්.
            </p>
            <div className="mt-3 max-w-xl sm:mt-8">
              <SearchBar />
            </div>
            <div className="mt-3 flex flex-wrap gap-3 sm:mt-6">
              <Link href="/explore" className="inline-flex h-11 items-center rounded-full bg-brand-600 px-6 text-sm font-bold text-white sm:h-12">
                Explore teachers
              </Link>
              <Link href="/map" className="inline-flex h-11 items-center rounded-full border border-ink-200 bg-white px-6 text-sm font-bold text-ink-800 sm:h-12">
                Browse by district
              </Link>
            </div>
            <dl className="mt-3 grid max-w-xl grid-cols-4 gap-2 sm:mt-10 sm:gap-4">
              <HeroStat label="Teachers" value={stats.teacherCount} />
              <HeroStat label="Verified" value={stats.verifiedCount} />
              <HeroStat label="Reviews" value={stats.reviewCount} />
              <HeroStat label="Districts" value={stats.districtCount} />
            </dl>
          </div>

          <div className="relative">
            <VideoPlaceholder
              title="Classroom film"
              caption="A silent poster stands in until GuruLens classroom footage is supplied."
              posterSrc="/media/placeholders/hero-classroom.svg"
              videoSrc="/media/video/hero-classroom.mp4"
              compact
            />
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
          <div className="mb-10 max-w-2xl">
            <p className="eyebrow">How it works</p>
            <h2 className="display-title mt-3 text-4xl sm:text-5xl">Three clear steps</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { n: "01", title: "Search", text: "Filter by subject, grade, language, teaching mode and district." },
              { n: "02", title: "Compare", text: "Open a public profile, check the verified badge, and read enrolled-student reviews." },
              { n: "03", title: "Learn", text: "Follow lessons, reels and quizzes from teachers you choose." },
            ].map((step) => (
              <article key={step.n} className="rounded-[28px] bg-ink-50 p-7">
                <p className="text-sm font-black text-brand-600">{step.n}</p>
                <h3 className="mt-3 text-2xl font-extrabold text-ink-900">{step.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-700">{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="district-map" className="scroll-mt-28 bg-[#eef4fa] py-6 lg:section-pad">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
          <div className="mb-3 flex flex-wrap items-end justify-between gap-3 lg:mb-10 lg:gap-4">
            <div>
              <p className="eyebrow">Island coverage</p>
              <h2 className="display-title mt-2 text-[1.85rem] sm:text-5xl lg:mt-3">Teachers by district</h2>
              <p className="mt-2 max-w-xl text-[14px] leading-relaxed text-ink-700 lg:mt-3 lg:text-[15px]">
                Every district is listed. A zero means no public teacher currently teaches there — not hidden coverage.
              </p>
            </div>
            <Link href="/map" className="text-sm font-bold text-brand-700">
              Open the full map
            </Link>
          </div>
          <DistrictMap districts={districtCounts} compact />
        </div>
      </section>

      <section className="section-pad bg-[linear-gradient(160deg,#134dae,#0c3587_55%,#08245f)] text-white">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-bold tracking-[0.16em] text-brand-200 uppercase">Trust</p>
            <h2 className="display-title mt-3 text-4xl text-white sm:text-5xl">Reviews stay tied to real classes</h2>
            <p className="mt-4 max-w-lg text-[16px] leading-relaxed text-white/75">
              The verified badge is earned. Reviews come from students who used an enrolment code.
              Rankings use those reviews — paid placement is not part of discovery.
            </p>
            <Link href="/about#verification" className="mt-6 inline-flex text-sm font-bold text-white underline-offset-4 hover:underline">
              Read the badge rules
            </Link>
          </div>
          <VideoPlaceholder
            title="Lesson preview"
            caption="Lesson films will replace this poster. The slot stays silent until then."
            posterSrc="/media/placeholders/lesson-preview.svg"
            videoSrc="/media/video/lesson-preview.mp4"
          />
        </div>
      </section>

      {topTeachers.length > 0 ? (
        <section className="section-pad bg-white">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
            <div className="mb-8 flex items-end justify-between gap-4">
              <div>
                <p className="eyebrow">Directory</p>
                <h2 className="display-title mt-3 text-4xl">Teachers on GuruLens</h2>
              </div>
              <Link href="/explore" className="text-sm font-bold text-brand-700">
                View all
              </Link>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {topTeachers.map((teacher) => (
                <TeacherCard key={teacher.profileId} teacher={teacher} />
              ))}
            </div>
          </div>
        </section>
      ) : (
        <section className="section-pad bg-white">
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
            <h2 className="display-title text-4xl">The teacher directory is open</h2>
            <p className="mt-3 text-ink-700">No public teacher profiles are listed yet. New educators can join from Teacher Studio.</p>
          </div>
        </section>
      )}

      {popular.length > 0 ? (
        <section className="section-pad">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
            <p className="eyebrow">Subjects</p>
            <h2 className="display-title mt-3 text-4xl">Browse by subject</h2>
            <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
              {popular.map((subject) => (
                <Link key={subject.slug} href={`/explore?subject=${subject.slug}`} className="rounded-[24px] bg-white p-5 shadow-sm ring-1 ring-ink-100">
                  <h3 className="font-bold text-ink-900">{subject.name}</h3>
                  {subject.nameSi ? (
                    <p lang="si" className="font-si text-sm text-ink-600">
                      {subject.nameSi}
                    </p>
                  ) : null}
                  <p className="mt-2 text-xs font-semibold text-ink-600">
                    {subject.teacherCount} teacher{subject.teacherCount === 1 ? "" : "s"}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="section-pad bg-white">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
          <LensyPreview />
          <div>
            <p className="eyebrow">Lens AI</p>
            <h2 className="display-title mt-3 text-4xl sm:text-5xl">Meet Lensy</h2>
            <p className="mt-4 max-w-lg text-[16px] leading-relaxed text-ink-700">
              Lensy is GuruLens&apos;s own study companion character. The assistant is not available in
              this product yet, so the preview stays silent and the feature is labelled Coming Soon.
            </p>
            <Link href="/lens" className="mt-6 inline-flex h-12 items-center rounded-full bg-brand-600 px-6 text-sm font-bold text-white">
              See Lens AI status
            </Link>
          </div>
        </div>
      </section>

      {topReviews.length > 0 ? (
        <section className="section-pad">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
            <p className="eyebrow">Student voices</p>
            <h2 className="display-title mt-3 text-4xl">Reviews from enrolled students</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {topReviews.map((review) => (
                <figure key={review.id} className="rounded-[24px] bg-white p-6 shadow-sm ring-1 ring-ink-100">
                  <blockquote className="text-[15px] leading-relaxed text-ink-700">
                    {truncate(review.feedback, 180)}
                  </blockquote>
                  <figcaption className="mt-4 text-sm font-bold text-ink-900">{review.author.name}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <LatestFromTeachers posts={recentPosts} isAuthenticated={Boolean(user)} />

      <section className="section-pad">
        <div className="mx-auto grid w-full max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-2">
          <article className="rounded-[28px] bg-brand-600 p-8 text-white sm:p-10">
            <p className="text-xs font-bold tracking-[0.16em] uppercase text-white/70">Students and parents</p>
            <h2 className="display-title mt-3 text-4xl text-white">Learn with a teacher you can check</h2>
            <Link href="/explore" className="mt-8 inline-flex h-12 items-center rounded-full bg-white px-6 text-sm font-bold text-brand-700">
              Start exploring
            </Link>
          </article>
          <article className="rounded-[28px] bg-ink-900 p-8 text-white sm:p-10">
            <p className="text-xs font-bold tracking-[0.16em] uppercase text-white/70">Teachers</p>
            <h2 className="display-title mt-3 text-4xl text-white">Keep your classroom public and clear</h2>
            <Link href={teacherCta.href} className="mt-8 inline-flex h-12 items-center rounded-full bg-white px-6 text-sm font-bold text-ink-900">
              {teacherCta.label}
            </Link>
          </article>
        </div>
      </section>

      <section id="faq" className="section-pad bg-white">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow">FAQ</p>
            <h2 className="display-title mt-3 text-4xl">Questions</h2>
            <p className="mt-3 text-ink-700">Still unsure? The team replies through the contact page.</p>
            <Link href="/contact" className="mt-5 inline-flex text-sm font-bold text-brand-700">
              Contact GuruLens
            </Link>
          </div>
          <div className="space-y-3">
            {FAQS.map((item) => (
              <details key={item.q} className="rounded-[22px] bg-ink-50 p-5">
                <summary className="cursor-pointer list-none text-[15px] font-bold text-ink-900 [&::-webkit-details-marker]:hidden">
                  {item.q}
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-ink-700">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function HeroStat({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <dt className="text-[10px] font-bold tracking-wider text-ink-600 uppercase sm:text-[11px]">{label}</dt>
      <dd className="mt-1 text-xl font-black tabular-nums text-ink-900 sm:text-3xl">{value}</dd>
    </div>
  );
}
