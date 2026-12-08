import type { Metadata } from "next";
import Image from "next/image";
import Breadcrumb from "@/components/Breadcrumb";
import Button from "@/components/Button";
import Logo from "@/components/Logo";
import { getJobs, getSiteSettings } from "@/lib/content";
import { getDictionary, path, toLocale } from "@/lib/i18n";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = toLocale(rawLocale);
  const t = getDictionary(locale).careers;

  return {
    title: t.title,
    description: t.lede,
    alternates: { canonical: path(locale, "/careers") },
  };
}

export default async function CareersPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = toLocale(rawLocale);
  const [site, jobs] = await Promise.all([
    getSiteSettings(locale),
    getJobs(locale),
  ]);
  const t = getDictionary(locale);

  return (
    <>
      <Breadcrumb
        baseUrl={site.url}
        items={[
          { label: t.breadcrumb.home, href: path(locale) },
          { label: t.breadcrumb.careers },
        ]}
      />

      <main className="mx-auto max-w-[1024px] px-6 pt-10 pb-20 sm:px-8">
        <div className="mb-12 text-center">
          <p className="m-0 mb-3 text-[15px] text-secondary">
            {t.careers.eyebrow}
          </p>
          <h1 className="m-0 mb-4 text-[clamp(2rem,4vw,3rem)] font-bold tracking-[-0.02em] text-ink">
            {t.careers.title}
          </h1>
          <p className="text-balance mx-auto my-0 max-w-[680px] text-[16px] leading-[1.7] text-secondary">
            {t.careers.lede}
          </p>
        </div>

        {jobs.length === 0 ? (
          <p className="py-12 text-center text-[15px] text-muted">
            {t.careers.empty}
          </p>
        ) : (
          <ul className="m-0 flex list-none flex-col gap-10 p-0">
            {jobs.map((job) => (
              <li
                key={job.slug}
                className="grid gap-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]"
              >
                <div className="relative aspect-[7/5] overflow-hidden rounded-2xl border border-line bg-sage-700">
                  {job.image ? (
                    <Image
                      src={job.image.src}
                      alt={job.image.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 350px"
                      className="object-cover"
                    />
                  ) : (
                    <div
                      aria-hidden
                      className="flex h-full items-center justify-center"
                    >
                      <Logo variant="mark" invert className="h-12 opacity-35" />
                    </div>
                  )}
                </div>
                <div className="flex flex-col items-start gap-4">
                  <div className="flex w-full flex-1 flex-col justify-center rounded-2xl border border-line bg-card p-6">
                    <h2 className="m-0 text-[clamp(1.2rem,2.2vw,1.5rem)] leading-[1.35] font-bold text-ink">
                      {job.title}
                    </h2>
                    {job.details && (
                      <p className="m-0 mt-2 text-[14.5px] text-secondary">
                        {job.details}
                      </p>
                    )}
                  </div>
                  <Button href={path(locale, `/careers/${job.slug}`)} size="md">
                    {t.careers.viewMore}
                    {/* Otherwise every link on the page reads the same. */}
                    <span className="sr-only">: {job.title}</span>
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </main>
    </>
  );
}
