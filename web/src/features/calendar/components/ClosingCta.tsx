import type { MouseEvent } from "react";

import { ArrowRight } from "lucide-react";
import { format } from "date-fns";
import { tr } from "date-fns/locale";

import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import type { CalendarEvent } from "@/features/calendar/components/MonthCalendar";
import { navTargetHref, scrollToNavTarget, SITE_SECTIONS } from "@/features/calendar/data/site-nav";
import { getCategoryColor } from "@/features/calendar/helpers/categories";

// Kartlar başlığın etrafına dağılır; dar ekranda yalnızca ilk ikisi görünür.
const CHIP_POSITIONS = [
  "left-[4%] top-[14%] -rotate-6",
  "right-[5%] top-[20%] rotate-[5deg]",
  "left-[10%] bottom-[12%] rotate-3 hidden md:flex",
  "right-[9%] bottom-[10%] -rotate-3 hidden md:flex",
];

/**
 * Sayfanın kapanışı: SSS'yi okuyup ikna olan ziyaretçiyi yukarı kaydırmadan
 * aboneliğe döndürür. Etrafındaki kartlar yaklaşan gerçek etkinliklerdir.
 */
export function ClosingCta({ highlights }: { highlights: CalendarEvent[] }) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    scrollToNavTarget(SITE_SECTIONS.abonelik);
  }

  return (
    <section className="mx-auto w-full max-w-6xl">
      <div className="relative isolate overflow-hidden rounded-[32px] border border-border bg-card px-6 py-24 text-center sm:py-32">
        <div className="bg-dot-grid pointer-events-none absolute inset-0 -z-10" aria-hidden />
        <div
          className="animate-glow-pulse pointer-events-none absolute top-1/2 left-1/2 -z-10 size-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/30 blur-[120px]"
          aria-hidden
        />

        {highlights.slice(0, CHIP_POSITIONS.length).map((event, index) => {
          const color = getCategoryColor(event.categories[0]?.slug);
          return (
            <div
              key={event.id}
              className={cn(
                "animate-float-slow pointer-events-none absolute -z-10 hidden max-w-[220px] items-center gap-3 rounded-2xl bg-paper px-3.5 py-2.5 text-left text-paper-ink shadow-[0_20px_40px_-16px_rgb(0_0_0/0.8)] sm:flex",
                CHIP_POSITIONS[index],
              )}
              style={{ animationDelay: `${index * -1.6}s` }}
              aria-hidden
            >
              <span className="flex w-9 shrink-0 flex-col items-center leading-none">
                <span className="font-display text-lg font-extrabold tabular-nums">
                  {format(event.start, "d")}
                </span>
                <span className="text-[9px] font-semibold text-brand-strong uppercase">
                  {format(event.start, "MMM", { locale: tr })}
                </span>
              </span>
              <span className="min-w-0">
                <span className="block truncate text-xs font-semibold">{event.title}</span>
                <span className="flex items-center gap-1 text-[10px] text-paper-muted">
                  <span className={cn("size-1.5 rounded-full", color.dot)} />
                  {event.categories[0]?.name}
                </span>
              </span>
            </div>
          );
        })}

        <h2 className="mx-auto max-w-2xl font-display text-4xl leading-[1] font-bold tracking-[-0.04em] text-balance sm:text-6xl">
          Yarının yaprağı <span className="text-brand">şimdiden hazır.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-md text-base text-pretty text-muted-foreground sm:text-lg">
          Bir dakikada abone olun. Ücretsiz, kayıt yok, reklam yok.
        </p>
        <Button asChild variant="brand" size="xl" className="group mt-8">
          <a href={navTargetHref(SITE_SECTIONS.abonelik)} onClick={handleClick}>
            Takvimimi oluştur
            <ArrowRight
              className="transition-transform duration-200 ease-out-strong group-hover:translate-x-0.5"
              aria-hidden
            />
          </a>
        </Button>
      </div>
    </section>
  );
}
