import { siteConfig } from "@/config/site.config";

/** Shared SEO fields used by the root route `head()` and social meta tags. */
const defaultSeo = {
  title: siteConfig.name,
  titleTemplate: `%s · ${siteConfig.name}`,
  description: siteConfig.description,
  keywords: [
    "takvim",
    "takvim aboneliği",
    "ICS",
    "webcal",
    "Google Takvim",
    "Apple Takvim",
    "Outlook",
  ],
  authors: [{ name: "Ömer Gülçiçek", url: "https://omergulcicek.com/" }],
  creator: "Ömer Gülçiçek",
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: siteConfig.url,
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: siteConfig.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
} as const;

/** Flatten `defaultSeo` into TanStack Router `head().meta` entries. */
export function seoHeadMeta() {
  const og = defaultSeo.openGraph;
  const twitter = defaultSeo.twitter;

  return [
    { title: defaultSeo.title },
    { name: "description", content: defaultSeo.description },
    { name: "keywords", content: defaultSeo.keywords.join(", ") },
    { name: "author", content: defaultSeo.creator },
    { name: "creator", content: defaultSeo.creator },
    { name: "robots", content: "index, follow" },
    { property: "og:type", content: og.type },
    { property: "og:locale", content: og.locale },
    { property: "og:url", content: og.url },
    { property: "og:title", content: og.title },
    { property: "og:description", content: og.description },
    { property: "og:site_name", content: og.siteName },
    { property: "og:image", content: og.images[0].url },
    { property: "og:image:type", content: "image/png" },
    { property: "og:image:width", content: String(og.images[0].width) },
    { property: "og:image:height", content: String(og.images[0].height) },
    { property: "og:image:alt", content: og.images[0].alt },
    { name: "twitter:card", content: twitter.card },
    { name: "twitter:title", content: twitter.title },
    { name: "twitter:description", content: twitter.description },
    { name: "twitter:image", content: twitter.images[0] },
    { name: "twitter:image:alt", content: og.images[0].alt },
  ];
}
