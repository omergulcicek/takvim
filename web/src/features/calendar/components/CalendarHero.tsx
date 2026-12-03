import type { MouseEvent, ReactNode } from "react";

import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import { Apple } from "@/components/ui/svgs/apple";
import { Google } from "@/components/ui/svgs/google";
import { MicrosoftOutlook } from "@/components/ui/svgs/microsoftOutlook";
import type { CategoryRow } from "@/features/calendar/api/categories";
import type { CalendarEvent } from "@/features/calendar/components/MonthCalendar";
import { TearOffCalendar } from "@/features/calendar/components/TearOffCalendar";
import { navTargetHref, scrollToNavTarget, SITE_SECTIONS } from "@/features/calendar/data/site-nav";
import type { NavTarget } from "@/features/calendar/data/site-nav";
import { getCategoryColor } from "@/features/calendar/helpers/categories";

type CalendarHeroProps = {
  events: CalendarEvent[];
  today: Date;
  todayCount: number;
  eventCount: number;
  categories: CategoryRow[];
  onEventClick: (event: CalendarEvent) => void;
};

function ScrollLink({
  target,
  className,
  children,
}: {
  target: NavTarget;
  className?: string;
  children: ReactNode;
}) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    scrollToNavTarget(target);
  }

  return (
    <a href={navTargetHref(target)} onClick={handleClick} className={className}>
      {children}
    </a>
  );
}

// "1.287" yerine "1.200+": kesin sayı her hafta değişir, yuvarlak sayı akılda kalır.
function roundedCount(count: number): string {
  const step = count >= 1000 ? 100 : 10;
  const rounded = Math.floor(count / step) * step;
  return `${rounded.toLocaleString("tr-TR")}+`;
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col">
      <span className="font-display text-2xl font-bold tracking-tight tabular-nums sm:text-3xl">
        {value}
      </span>
      <span className="text-xs text-muted-foreground sm:text-sm">{label}</span>
    </div>
  );
}

function CategoryMarquee({ categories }: { categories: CategoryRow[] }) {
  // Kesintisiz kayma için liste iki kez basılır; animasyon yarı genişlikte döner.
  const loop = [...categories, ...categories];

  return (
    <div
      className="relative overflow-hidden border-y border-border/60 bg-card/40 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)] py-4"
      aria-hidden
    >
      <div className="animate-marquee flex w-max gap-8 pr-8 hover:[animation-play-state:paused]">
        {loop.map((category, index) => {
          const color = getCategoryColor(category.slug);
          return (
            <span
              key={`${category.slug}-${index}`}
              className="flex items-center gap-2.5 text-sm whitespace-nowrap text-muted-foreground"
            >
              <span className={cn("size-2 rounded-full", color.dot)} />
              {category.name}
            </span>
          );
        })}
      </div>
    </div>
  );
}

export function CalendarHero({
  events,
  today,
  todayCount,
  eventCount,
  categories,
  onEventClick,
}: CalendarHeroProps) {
  return (
    <div className="relative">
      {/* Arka plan: nokta ızgarası ve yaprağın arkasındaki kırmızı ışık */}
      <div
        className="animate-glow-pulse pointer-events-none absolute top-24 right-[8%] hidden size-[520px] rounded-full bg-brand/25 blur-[120px] lg:block"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute top-[38rem] left-1/2 size-[420px] -translate-x-1/2 rounded-full bg-brand/20 blur-[110px] lg:hidden"
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pt-8 pb-16 sm:pt-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 lg:pt-20 lg:pb-28">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <ScrollLink
            target={SITE_SECTIONS.onizleme}
            className="group inline-flex items-center gap-2.5 rounded-full border border-border bg-card/60 py-1.5 pr-3 pl-2.5 text-xs font-medium text-muted-foreground backdrop-blur transition-colors duration-150 hover:border-brand/40 hover:text-foreground sm:text-sm"
          >
            <span className="animate-live-dot size-2 rounded-full bg-brand" aria-hidden />
            <span>
              Bugün takvimde <span className="text-foreground tabular-nums">{todayCount}</span>{" "}
              etkinlik var
            </span>
            <ArrowRight
              className="size-3.5 transition-transform duration-200 ease-out-strong group-hover:translate-x-0.5"
              aria-hidden
            />
          </ScrollLink>

          <h1 className="mt-6 font-display text-[44px] leading-[0.95] font-bold tracking-[-0.045em] text-balance sm:text-6xl lg:text-[80px]">
            Takviminiz <span className="block text-brand">kendini doldursun.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base text-pretty text-muted-foreground sm:text-lg">
            Kandiller, bayramlar, derbiler, şairlerin doğum günleri ve tarihte bugün. Bir kez abone
            olun; etkinlikler telefonunuzun takvimine kendiliğinden düşsün, skorlar bile
            güncellensin.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3 lg:justify-start">
            <Button asChild variant="brand" size="xl" className="group">
              <ScrollLink target={SITE_SECTIONS.abonelik}>
                Takvimimi oluştur
                <ArrowRight
                  className="transition-transform duration-200 ease-out-strong group-hover:translate-x-0.5"
                  aria-hidden
                />
              </ScrollLink>
            </Button>
            <Button asChild variant="ghost" size="xl" className="text-muted-foreground">
              <ScrollLink target={SITE_SECTIONS.onizleme}>Takvime göz at</ScrollLink>
            </Button>
          </div>

          <div className="mt-6 hidden items-center gap-3 text-xs text-muted-foreground sm:flex sm:text-sm">
            <span>Çalıştığı uygulamalar</span>
            <span
              className="flex items-center gap-2"
              aria-label="Apple Takvim, Google Takvim, Outlook"
            >
              <span className="grid size-7 place-items-center rounded-full bg-card shadow-surface">
                <Apple className="size-3.5 fill-foreground" aria-hidden />
              </span>
              <span className="grid size-7 place-items-center rounded-full bg-card shadow-surface">
                <Google className="size-3.5" aria-hidden />
              </span>
              <span className="grid size-7 place-items-center rounded-full bg-card shadow-surface">
                <MicrosoftOutlook className="size-3.5" aria-hidden />
              </span>
            </span>
          </div>

          <div className="mt-10 hidden w-full max-w-md grid-cols-3 gap-6 border-t border-border/70 pt-6 text-left sm:grid">
            <Stat value={roundedCount(eventCount)} label="etkinlik" />
            <Stat value={String(categories.length)} label="ayrı takvim" />
            <Stat value="0 ₺" label="kayıtsız, reklamsız" />
          </div>
        </div>

        <div className="relative flex justify-center pt-4 sm:pt-6 lg:justify-end lg:pt-0 lg:pr-6">
          <TearOffCalendar events={events} today={today} onEventClick={onEventClick} />
        </div>
      </div>

      <CategoryMarquee categories={categories} />
    </div>
  );
}
