import type { SiteConfig } from "@/types/site-config.types";
import { env } from "@/env";

import { getSiteUrl } from "@/lib/site-url";

const siteUrl = getSiteUrl();

export const siteConfig: SiteConfig = {
  name: env.VITE_APP_NAME,
  description:
    "Kandiller, bayramlar, derbiler ve tarihte bugün; telefonunuzun takviminde. Bir kez abone olun, Apple, Google veya Outlook takviminiz kendini doldursun.",
  url: siteUrl,
  ogImage: `${siteUrl}/og.png`,
  links: {
    github: "https://github.com/omergulcicek/takvim",
    twitter: "https://omergulcicek.com/",
    buyMeACoffee: "https://buymeacoffee.com/omergulcicek",
  },
};
