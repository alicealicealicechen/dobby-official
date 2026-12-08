import { groq } from "next-sanity";

/**
 * Every query filters on `language` — Sanity translates at document level, so
 * a zh post and its en counterpart are two documents sharing a slug.
 */

/** Shared SEO projection — matches the `seo` object in sanity/schemaTypes. */
const SEO = groq`seo{metaTitle, metaDescription, canonicalUrl, noIndex, "ogImage": ogImage.asset->url}`;

const POST_FIELDS = groq`
  title,
  "slug": slug.current,
  excerpt,
  "category": categories[0]->slug.current,
  "publishedAt": string::split(publishedAt, "T")[0],
  readTime,
  "mainImage": select(defined(mainImage.asset) => {"src": mainImage.asset->url, "alt": coalesce(mainImage.alt, "")}),
  body[]{ ..., _type == "image" => { ..., "url": asset->url } },
  ${SEO}
`;

export const siteSettingsQuery = groq`
  *[_type == "siteSettings" && language == $locale][0]{
    "name": siteName,
    tagline,
    description,
    url,
    email,
    address,
    linkedin,
    authorName
  }
`;

/**
 * Listings require a slug.
 *
 * Published documents always have one — the Studio would not let them through
 * otherwise. Drafts are a different matter: draft mode renders whatever an
 * editor has half-typed, and a document with no slug has no URL, so listing it
 * produces a card linking nowhere. Filtering here keeps a preview honest about
 * what is actually reachable.
 */
export const categoriesQuery = groq`
  *[_type == "blog-category" && language == $locale && defined(slug.current)] | order(order asc){
    title,
    "slug": slug.current,
    description,
    color
  }
`;

export const categoryQuery = groq`
  *[_type == "blog-category" && slug.current == $slug && language == $locale][0]{
    title,
    "slug": slug.current,
    description,
    color
  }
`;

export const postsQuery = groq`
  *[_type == "post" && language == $locale && defined(slug.current) && seo.noIndex != true] | order(publishedAt desc){
    ${POST_FIELDS}
  }
`;

export const postQuery = groq`
  *[_type == "post" && slug.current == $slug && language == $locale][0]{
    ${POST_FIELDS}
  }
`;

export const postsByCategoryQuery = groq`
  *[_type == "post" && language == $locale && defined(slug.current) && $slug in categories[]->slug.current] | order(publishedAt desc){
    ${POST_FIELDS}
  }
`;


const JOB_FIELDS = groq`
  title,
  "slug": slug.current,
  details,
  "image": select(defined(image.asset) => {"src": image.asset->url, "alt": coalesce(image.alt, "")}),
  body[]{ ..., _type == "image" => { ..., "url": asset->url } },
  applyUrl,
  ${SEO}
`;

/** Jobs with no order sort after the numbered ones, newest first. */
export const jobsQuery = groq`
  *[_type == "job" && language == $locale && defined(slug.current)] | order(coalesce(order, 9999) asc, _createdAt desc){
    ${JOB_FIELDS}
  }
`;

export const jobQuery = groq`
  *[_type == "job" && slug.current == $slug && language == $locale][0]{
    ${JOB_FIELDS}
  }
`;

export const homePageQuery = groq`
  *[_type == "homePage" && language == $locale][0]{
    "hero": {
      "eyebrow": heroEyebrow,
      "titleLead": heroTitleLead,
      "titleRest": heroTitleRest,
      "highlight": heroHighlight,
      "lede": heroLede,
      "button": heroButton
    },
    "band": {
      "title": bandTitle,
      "body": bandBody,
      "image": bandImage.asset->url,
      "imageAlt": bandImage.alt
    },
    darkBands[]{ title, body },
    "platform": {
      "title": platformTitle,
      "body": platformBody,
      "items": platformItems[]{ title, body }
    },
    pointsTitle,
    points[]{ title, body },
    "cta": {
      "eyebrow": ctaEyebrow,
      "title": ctaTitle,
      "lede": ctaLede,
      "primary": ctaPrimary,
      "secondary": ctaSecondary[]{ label, to }
    }
  }
`;

export const productPageQuery = groq`
  *[_type == "productPage" && language == $locale][0]{
    "hero": { "title": heroTitle, "lede": heroLede },
    "overview": {
      "image": overviewImage.asset->url,
      "imageAlt": overviewImage.alt,
      features[]{ icon, title, body }
    },
    stepsTitle,
    steps[]{ title, body },
    plansTitle,
    plans[]{ name, subtitle, description, features, cta },
    faqTitle,
    faqs[]{ q, a },
    "closing": { "title": closingTitle, "cta": closingCta }
  }
`;


/**
 * Every redirect from every siteSettings document, flattened into one list.
 *
 * The field sits on a per-language document, but a redirect is not language
 * specific — an old URL is an old URL. Merging both documents means an editor
 * cannot get it wrong by putting the entry in the "other" language.
 */
export const redirectsQuery = groq`
  *[_type == "siteSettings"].redirects[]{from, to}
`;
