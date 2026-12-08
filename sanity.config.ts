import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import {
  defineDocuments,
  defineLocations,
  presentationTool,
} from "sanity/presentation";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./src/sanity/schemaTypes";
import { apiVersion, dataset, projectId } from "./src/lib/sanity.env";

/**
 * Studio config for the embedded editor at /studio.
 *
 * `projectId` falls back to a placeholder so the module can be imported (and
 * the route type-checked and built) before Phase 0 sets the env vars. The page
 * itself refuses to mount the Studio until a real id is present — see
 * `isSanityConfigured`.
 */

/**
 * Which page each document appears on, so Presentation can open the right URL
 * and the editor is told where a document is used.
 *
 * Documents are per language, so the locale comes off the document rather than
 * from a hardcoded prefix — otherwise editing the English home page would open
 * a preview of the Chinese one.
 */
const locations = {
  homePage: defineLocations({
    select: { language: "language" },
    resolve: (doc) => ({
      locations: [{ title: "Home page", href: `/${doc?.language ?? "zh"}` }],
    }),
  }),
  productPage: defineLocations({
    select: { language: "language" },
    resolve: (doc) => ({
      locations: [
        { title: "Product page", href: `/${doc?.language ?? "zh"}/product` },
      ],
    }),
  }),
  post: defineLocations({
    select: { language: "language", slug: "slug.current", title: "title" },
    resolve: (doc) =>
      doc?.slug
        ? {
            locations: [
              {
                title: doc.title ?? "Post",
                href: `/${doc.language ?? "zh"}/product-guide/${doc.slug}`,
              },
              { title: "Product Guide index", href: `/${doc.language ?? "zh"}/product-guide` },
            ],
          }
        : { locations: [] },
  }),
  job: defineLocations({
    select: { language: "language", slug: "slug.current", title: "title" },
    resolve: (doc) =>
      doc?.slug
        ? {
            locations: [
              {
                title: doc.title ?? "Job opening",
                href: `/${doc.language ?? "zh"}/careers/${doc.slug}`,
              },
              { title: "Careers", href: `/${doc.language ?? "zh"}/careers` },
            ],
          }
        : { locations: [] },
  }),
  "blog-category": defineLocations({
    select: { language: "language", slug: "slug.current", title: "title" },
    resolve: (doc) =>
      doc?.slug
        ? {
            locations: [
              {
                title: doc.title ?? "Category",
                href: `/${doc.language ?? "zh"}/product-guide/category/${doc.slug}`,
              },
            ],
          }
        : { locations: [] },
  }),
};

/**
 * Which document backs each URL — the other direction from `locations`.
 *
 * Without this, Presentation can render the site but cannot tell which document
 * produced the page in the iframe, so it shows the preview alone with no editor
 * beside it. Both resolvers are needed for the split view: this one opens the
 * right document as the editor navigates the preview, `locations` tells a
 * document where it is used.
 *
 * Order matters — the first matching route wins, so anything specific goes
 * above the pattern that would otherwise swallow it.
 */
const mainDocuments = defineDocuments([
  {
    route: "/:locale/product-guide/category/:slug",
    filter: `_type == "blog-category" && slug.current == $slug && language == $locale`,
  },
  {
    route: "/:locale/product-guide/:slug",
    filter: `_type == "post" && slug.current == $slug && language == $locale`,
  },
  {
    route: "/:locale/careers/:slug",
    filter: `_type == "job" && slug.current == $slug && language == $locale`,
  },
  {
    route: "/:locale/product",
    filter: `_type == "productPage" && language == $locale`,
  },
  {
    route: "/:locale",
    filter: `_type == "homePage" && language == $locale`,
  },
]);

export default defineConfig({
  name: "dobby",
  title: "Dobby AI",
  basePath: "/studio",
  projectId: projectId ?? "missing-project-id",
  dataset,
  apiVersion,
  schema: { types: schemaTypes },
  plugins: [
    presentationTool({
      // Same origin as the Studio, so the site loads in the preview iframe
      // under the `frame-ancestors 'self'` policy set in next.config.
      previewUrl: { previewMode: { enable: "/api/draft-mode/enable" } },
      resolve: { locations, mainDocuments },
    }),
    structureTool(),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
});
