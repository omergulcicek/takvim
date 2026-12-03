import { ArrowUpRight } from "lucide-react";

import { siteConfig } from "@/config/site.config";

import { BuyMeACoffeeButton } from "@/components/shared/BuyMeACoffeeButton";

/**
 * Sayfanın en alttaki ricası: projenin neden desteğe ihtiyaç duyduğu ve kahve
 * düğmesi. Gitscout ana sayfasındaki destek bölümüyle aynı yapıdadır.
 */
export function SupportSection() {
  return (
    <section
      className="mx-auto flex w-full max-w-6xl flex-col gap-6 rounded-3xl border border-border bg-card p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8"
      aria-labelledby="support-heading"
    >
      <div className="flex max-w-xl flex-col gap-2">
        <h2 id="support-heading" className="font-display text-xl font-semibold tracking-tight">
          Takvim'e destek ol
        </h2>
        <p className="text-pretty text-muted-foreground">
          Takvim ücretsiz ve açık kaynak. Sunucu ve veritabanı masraflarını destekçiler karşılıyor;
          bir kahve projenin yaşamasına yardım eder.
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-3">
          <BuyMeACoffeeButton />
          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-sm text-sm font-medium underline underline-offset-4 outline-none hover:no-underline focus-visible:ring-2 focus-visible:ring-ring"
          >
            GitHub'da yıldız ver
            <ArrowUpRight aria-hidden className="size-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
