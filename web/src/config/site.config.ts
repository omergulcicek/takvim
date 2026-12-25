import type { SiteConfig } from "@/types/site-config.types";
import { env } from "@/env";

import { getSiteUrl } from "@/lib/site-url";

const siteUrl = getSiteUrl();

export const siteConfig: SiteConfig = {
  name: env.VITE_APP_NAME,
  description:
    "Ücretsiz takvim aboneliği. Dini günleri, maçları ve yıl dönümlerini seç, Apple, Google ya da Outlook takvimine eklensin. Yenileri kendiliğinden gelir.",
  url: siteUrl,
  // Platforms cache the image by address: raise `v` when `public/og.png` changes.
  ogImage: `${siteUrl}/og.png?v=2`,
  links: {
    github: "https://github.com/omergulcicek/takvim",
    twitter: "https://x.com/omergulcicek",
    linkedin: "https://www.linkedin.com/in/omergulcicek",
    email: "iletisim@omergulcicek.com",
    buyMeACoffee: "https://buymeacoffee.com/omergulcicek",
  },
};
