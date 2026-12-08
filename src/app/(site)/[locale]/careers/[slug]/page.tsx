import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/Breadcrumb";
import PostBody, { tableOfContents } from "@/components/PostBody";
import ShareActions from "@/components/ShareActions";
import { getJob, getJobs, getSiteSettings } from "@/lib/content";
import { getDictionary, locales, path, toLocale } from "@/lib/i18n";

export const revalidate = 60;

export async function generateStaticParams() {
  const params = await Promise.all(
    locales.map(async (locale) => {
      const jobs = await getJobs(locale);
      return jobs.map((job) => ({ locale, slug: job.slug }));
    }),
  );
  return params.flat();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale = toLocale(rawLocale);
  const job = await getJob(slug, locale);
  if (!job) return {};

  return {
    title: job.seo?.metaTitle ?? job.title,
    description: job.seo?.metaDescription ?? job.details ?? undefined,
    alternates: {
      canonical: job.seo?.canonicalUrl ?? path(locale, `/careers/${slug}`),
    },
    robots: job.seo?.noIndex ? { index: false, follow: false } : undefined,
    ...(job.seo?.ogImage
      ? { openGraph: { title: job.title, images: [job.seo.ogImage] } }
      : {}),
  };
}

export default async function JobPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  const locale = toLocale(rawLocale);
  const [site, job] = await Promise.all([
    getSiteSettings(locale),
    getJob(slug, locale),
  ]);

  if (!job) notFound();

  const t = getDictionary(locale);
  const body = job.body ?? [];
  const toc = tableOfContents(body);

  return (
    <>
      <Breadcrumb
        baseUrl={site.url}
        items={[
          { label: t.breadcrumb.home, href: path(locale) },
          { label: t.breadcrumb.careers, href: path(locale, "/careers") },
          { label: job.title },
        ]}
      />

      <main>
        <header className="mx-auto max-w-[1200px] px-6 pt-8 pb-10 sm:px-8">
          <h1 className="m-0 mb-4 max-w-[760px] text-[clamp(1.7rem,3.5vw,2.75rem)] leading-[1.3] font-bold tracking-[-0.02em] text-ink">
            {job.title}
          </h1>
          {job.details && (
            <p className="m-0 text-[15px] text-secondary">{job.details}</p>
          )}
          {job.image && (
            <Image
              src={job.image.src}
              alt={job.image.alt}
              width={1200}
              height={280}
              sizes="(max-width: 1200px) 100vw, 1136px"
              className="mt-8 block h-[180px] w-full rounded-2xl object-cover sm:h-[280px]"
            />
          )}
        </header>

        <section
          className={`mx-auto grid max-w-[1200px] items-start gap-14 px-6 pb-16 sm:px-8 ${
            toc.length > 0 ? "lg:grid-cols-[220px_1fr]" : ""
          }`}
        >
          {toc.length > 0 && (
            <nav
              aria-label={t.blog.toc}
              className="top-24 hidden flex-col gap-2.5 rounded-xl border border-line bg-card p-5 lg:sticky lg:flex"
            >
              <h2 className="m-0 mb-1 text-xs font-bold tracking-[0.03em] text-ink">
                {t.blog.toc}
              </h2>
              {toc.map((entry) => (
                <a
                  key={entry.id}
                  href={`#${entry.id}`}
                  className="inline-flex min-h-6 items-center text-[13.5px] text-secondary hover:text-primary"
                >
                  {entry.text}
                </a>
              ))}
            </nav>
          )}

          <div>
            <PostBody body={body} />
            {job.applyUrl && (
              <a
                href={job.applyUrl}
                className="mt-2 mb-8 inline-flex h-12 items-center rounded-lg bg-primary px-7 text-[15px] font-semibold text-on-primary transition-colors duration-150 ease-standard hover:bg-primary-hover"
              >
                {t.careers.apply}
              </a>
            )}
            <ShareActions
              t={{
                copyLink: t.blog.copyLink,
                copied: t.blog.copied,
                shareLinkedIn: t.blog.shareLinkedIn,
              }}
            />
            <p className="mt-8">
              <Link
                href={path(locale, "/careers")}
                className="text-sm font-semibold"
              >
                {t.careers.all}
              </Link>
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
