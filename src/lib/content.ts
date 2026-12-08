/**
 * Content layer.
 *
 * Types mirror the Sanity content model in `sanity/schemaTypes`. Accessors take
 * a locale and query Sanity through `lib/sanity.ts`, falling back to the seed
 * content below when the CMS is not configured yet.
 *
 * Translation is document-level: in Sanity each post/category exists once per
 * language with a `language` field, and every query filters on it. The seed
 * data mirrors that by keying each collection on locale.
 */

import { overlay, sanityFetch } from "./sanity";
import {
  categoriesQuery,
  categoryQuery,
  jobQuery,
  jobsQuery,
  postQuery,
  postsByCategoryQuery,
  postsQuery,
  redirectsQuery,
  siteSettingsQuery,
} from "./queries";
import { locales, type Locale } from "./i18n";
import type { PortableTextBlock } from "@portabletext/types";

export type Seo = {
  metaTitle?: string;
  metaDescription?: string;
  canonicalUrl?: string;
  ogImage?: string;
  noIndex?: boolean;
};

export type Category = {
  title: string;
  slug: string;
  description?: string;
  /** Accent used for the card band and category label. */
  color: string;
};

/**
 * Seed content is authored in this shape because it is far easier to read and
 * edit than raw Portable Text. `toPortableText` converts it at the accessor
 * boundary, so the rendering path is identical whether a post comes from here
 * or from Sanity.
 */
type SeedSection = {
  id: string;
  heading: string;
  paragraphs: string[];
};

function textBlock(
  key: string,
  style: "h2" | "normal",
  text: string,
): PortableTextBlock {
  return {
    _type: "block",
    _key: key,
    style,
    markDefs: [],
    children: [{ _type: "span", _key: `${key}-s`, text, marks: [] }],
  };
}

function toPortableText(sections: SeedSection[]): PortableTextBlock[] {
  return sections.flatMap((section) => [
    textBlock(`${section.id}-h`, "h2", section.heading),
    ...section.paragraphs.map((text, i) =>
      textBlock(`${section.id}-p${i}`, "normal", text),
    ),
  ]);
}

export type Post = {
  title: string;
  slug: string;
  excerpt: string;
  /** Null when the post has not been filed under one. */
  category: string | null;
  publishedAt: string;
  readTime: string;
  /** Served from the Sanity asset CDN; absent until the post has one. */
  mainImage?: { src: string; alt: string };
  body: PortableTextBlock[];
  seo?: Seo;
};

/** GROQ returns null for anything the editor left blank. */
export type Job = {
  title: string;
  slug: string;
  /** One line under the title, e.g. "Taipei · Full-time". */
  details: string | null;
  image: { src: string; alt: string } | null;
  body: PortableTextBlock[] | null;
  applyUrl: string | null;
  seo: Seo | null;
};

export type SiteSettings = {
  name: string;
  /** Byline shown on every post — the blog has no per-author documents. */
  authorName: string;
  tagline: string;
  description: string;
  url: string;
  email: string;
  address: string[];
  linkedin: string;
};

/**
 * Structural fallback, not editorial content: the footer and `metadataBase`
 * cannot render without these. A `siteSettings` document in Sanity overrides
 * them field by field, so publishing one is still a live test.
 */
const SITE: Record<Locale, SiteSettings> = {
  zh: {
    name: "Dobby AI",
    authorName: "Dobby AI 團隊",
    tagline: "地端企業級 AI 平台",
    description:
      "地端企業級 AI 平台，為高複雜、關鍵基礎設施場域設計，讓 AI 成為真正融入團隊的工作夥伴。",
    url: "https://dobbyai.co",
    email: "sales@dobbyai.co",
    address: [
      "3F.-3, No. 262, Sec. 2, Beixin Rd.,",
      "Xindian Dist., New Taipei City, Taiwan",
    ],
    linkedin: "https://www.linkedin.com/company/dobbyai-co",
  },
  en: {
    name: "Dobby AI",
    authorName: "Dobby AI Team",
    tagline: "On-premise enterprise AI platform",
    description:
      "An on-premise enterprise AI platform built for complex, critical-infrastructure environments — so AI can genuinely join the team.",
    url: "https://dobbyai.co",
    email: "sales@dobbyai.co",
    address: [
      "3F.-3, No. 262, Sec. 2, Beixin Rd.,",
      "Xindian Dist., New Taipei City, Taiwan",
    ],
    linkedin: "https://www.linkedin.com/company/dobbyai-co",
  },
};

/**
 * Blog content comes from Sanity only — these are deliberately empty so that
 * anything appearing on the blog is provably real CMS data. Create a
 * `blog-category` and a `post` in the Studio (remember the `language` field)
 * and they show up here.
 */
const CATEGORIES: Record<Locale, Category[]> = { zh: [], en: [] };

type SeedPost = Omit<Post, "body"> & { body: SeedSection[] };

const POSTS: Record<Locale, SeedPost[]> = { zh: [], en: [] };

/* ------------------------------------------------------------------
   Accessors — Sanity first, seed content as the fallback.
   ------------------------------------------------------------------ */

export async function getSiteSettings(locale: Locale): Promise<SiteSettings> {
  const remote = await sanityFetch<SiteSettings>(siteSettingsQuery, { locale }, ["siteSettings"]);
  return overlay(SITE[locale], remote);
}

export async function getCategories(locale: Locale): Promise<Category[]> {
  const remote = await sanityFetch<Category[]>(categoriesQuery, { locale }, ["blog-category"]);
  return remote?.length ? remote : CATEGORIES[locale];
}

export async function getCategory(
  slug: string,
  locale: Locale,
): Promise<Category | null> {
  const remote = await sanityFetch<Category>(categoryQuery, { slug, locale }, ["blog-category"]);
  return remote ?? CATEGORIES[locale].find((c) => c.slug === slug) ?? null;
}

function hydrate(post: SeedPost): Post {
  return { ...post, body: toPortableText(post.body) };
}

export async function getPosts(locale: Locale): Promise<Post[]> {
  const remote = await sanityFetch<Post[]>(postsQuery, { locale }, ["post"]);
  if (remote?.length) return remote;
  return [...POSTS[locale]]
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .map(hydrate);
}

export async function getPost(
  slug: string,
  locale: Locale,
): Promise<Post | null> {
  const remote = await sanityFetch<Post>(postQuery, { slug, locale }, ["post"]);
  if (remote) return remote;
  const seed = POSTS[locale].find((p) => p.slug === slug);
  return seed ? hydrate(seed) : null;
}

export async function getPostsByCategory(
  slug: string,
  locale: Locale,
): Promise<Post[]> {
  const remote = await sanityFetch<Post[]>(
    postsByCategoryQuery,
    { slug, locale },
    ["post", "blog-category"],
  );
  if (remote?.length) return remote;
  const posts = await getPosts(locale);
  return posts.filter((p) => p.category === slug);
}

/** No seed fallback: no documents means no openings. */
export async function getJobs(locale: Locale): Promise<Job[]> {
  return (await sanityFetch<Job[]>(jobsQuery, { locale }, ["job"])) ?? [];
}

export async function getJob(slug: string, locale: Locale): Promise<Job | null> {
  return sanityFetch<Job>(jobQuery, { slug, locale }, ["job"]);
}

/**
 * Resolves a post's category record. Returns a neutral placeholder rather than
 * undefined when the list is empty or the slug is unknown, so a post whose
 * category has not been created yet still renders.
 */
const UNCATEGORISED: Category = {
  title: "",
  slug: "",
  color: "var(--neutral-600)",
};

export function resolveCategory(
  categories: Category[],
  slug: string | null,
): Category {
  return (
    categories.find((c) => c.slug === slug) ?? categories[0] ?? UNCATEGORISED
  );
}

/** One CMS-managed redirect. Both paths are absolute and start with a slash. */
export type Redirect = { from: string; to: string };

/**
 * Redirects managed by marketing in siteSettings.
 *
 * Consumed by the locale catch-all, which only runs once no real route has
 * matched — so a redirect can never shadow a live page, however it is typed.
 * That is the whole reason this lives in the catch-all rather than in
 * next.config: a build-time list would also go stale until the next deploy,
 * which is exactly the silent trap the `page` type used to be.
 *
 * No seed fallback: an empty list is the correct answer for a site with no
 * redirects, and inventing one here would be content rather than structure.
 */
export async function getRedirects(): Promise<Redirect[]> {
  const remote = await sanityFetch<Redirect[]>(redirectsQuery, {}, [
    "siteSettings",
  ]);
  return remote ?? [];
}

/**
 * Resolves a path to its redirect target, or null when there is none.
 *
 * Matching is forgiving because a redirect that silently fails to fire looks
 * exactly like one that was never added: the path is compared with and without
 * its locale prefix, ignoring case and trailing slashes, so an editor may type
 * `/zh/old-page` or `/old-page` and get what they meant either way.
 *
 * The target is then normalised: an external http(s) URL passes through, an
 * internal path picks up the current locale unless one was already written.
 * Anything else — a bare word, a `javascript:` scheme, a protocol-relative
 * `//host` — returns null rather than emitting a Location header built from
 * whatever was in the field.
 */
export function resolveRedirect(
  redirects: Redirect[],
  locale: string,
  pathWithoutLocale: string,
): string | null {
  const norm = (p: string) => p.toLowerCase().replace(/\/+$/, "") || "/";
  const wanted = [norm(`/${locale}${pathWithoutLocale}`), norm(pathWithoutLocale)];

  const hit = redirects.find(
    (r) => r?.from && r?.to && wanted.includes(norm(r.from)),
  );
  if (!hit) return null;

  const to = hit.to.trim();
  if (/^https?:\/\//i.test(to)) return to;
  // Rejected rather than repaired: "//evil.example" is a protocol-relative URL,
  // not a path, and prefixing a locale onto it would quietly change where it
  // points instead of refusing an entry that was never valid.
  if (!to.startsWith("/") || to.startsWith("//")) return null;

  const prefixed = new RegExp(`^/(${locales.join("|")})(/|$)`).test(to);
  return prefixed ? to : `/${locale}${to}`;
}
