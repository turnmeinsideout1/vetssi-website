import type { MetadataRoute } from "next";
import { procedures } from "@/lib/sheets";
import { posters } from "@/content/posters";
import { protocols } from "@/data/protocols";
import { coreDefinitions } from "@/data/ssi-definitions";
import { SITE_URL } from "@/lib/site";

const staticRoutes: MetadataRoute.Sitemap = ([
  { url: SITE_URL, changeFrequency: "weekly", priority: 1.0 },
  { url: `${SITE_URL}/checklist`, changeFrequency: "monthly", priority: 0.95 },
  { url: `${SITE_URL}/posters`, changeFrequency: "monthly", priority: 0.95 },
  { url: `${SITE_URL}/instructions`, changeFrequency: "monthly", priority: 0.9 },
  { url: `${SITE_URL}/protocols`, changeFrequency: "monthly", priority: 0.85 },
  { url: `${SITE_URL}/procedures`, changeFrequency: "monthly", priority: 0.9 },
  { url: `${SITE_URL}/ssi-definitions`, changeFrequency: "monthly", priority: 0.9 },
  { url: `${SITE_URL}/ssi-definitions/core`, changeFrequency: "monthly", priority: 0.85 },
  { url: `${SITE_URL}/ssi-definitions/wound-classification`, changeFrequency: "monthly", priority: 0.8 },
  { url: `${SITE_URL}/ssi-definitions/surveillance`, changeFrequency: "monthly", priority: 0.8 },
  { url: `${SITE_URL}/about`, changeFrequency: "monthly", priority: 0.5 },
  { url: `${SITE_URL}/contributors`, changeFrequency: "monthly", priority: 0.5 },
] satisfies MetadataRoute.Sitemap).map((route) => ({
  ...route,
  lastModified: new Date(),
}));

const procedureRoutes: MetadataRoute.Sitemap = procedures.map((p) => ({
  url: `${SITE_URL}/procedures/${p.slug}`,
  lastModified: new Date(),
  changeFrequency: "monthly",
  priority: 0.9,
}));

const definitionRoutes: MetadataRoute.Sitemap = coreDefinitions.map((d) => ({
  url: `${SITE_URL}/ssi-definitions/core/${d.slug}`,
  lastModified: new Date(),
  changeFrequency: "monthly",
  priority: 0.85,
}));

const posterRoutes: MetadataRoute.Sitemap = posters.map((p) => ({
  url: `${SITE_URL}/posters/${p.slug}`,
  lastModified: new Date(),
  changeFrequency: "monthly",
  priority: 0.9,
}));

// Restored at their original vetssi.com URLs. /t/<topic> links are redirects
// and are deliberately not listed.
const protocolRoutes: MetadataRoute.Sitemap = protocols.map((p) => ({
  url: `${SITE_URL}/protocols/${p.slug}`,
  lastModified: new Date(),
  changeFrequency: "monthly",
  priority: 0.8,
}));

export default function sitemap(): MetadataRoute.Sitemap {
  return [...staticRoutes, ...procedureRoutes, ...posterRoutes, ...protocolRoutes, ...definitionRoutes];
}
