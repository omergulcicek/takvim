import { useEffect, useMemo, useState } from "react";
import { useSuspenseQuery } from "@tanstack/react-query";

import { addDays } from "date-fns";

import { cn } from "@/lib/utils";

import { categoriesQueryOptions } from "@/features/calendar/api/categories";
import { eventsQueryOptions } from "@/features/calendar/api/events";
import {
  CalendarCategoryFilterButton,
  CalendarCategorySidebar,
} from "@/features/calendar/components/CalendarCategorySidebar";
import { CalendarHero } from "@/features/calendar/components/CalendarHero";
import { ClosingCta } from "@/features/calendar/components/ClosingCta";
import { EventDetailDialog } from "@/features/calendar/components/EventDetailDialog";
import { FaqSection } from "@/features/calendar/components/FaqSection";
import { HowToSubscribeSection } from "@/features/calendar/components/HowToSubscribeSection";
import { MonthCalendar } from "@/features/calendar/components/MonthCalendar";
import type { CalendarEvent } from "@/features/calendar/components/MonthCalendar";
import { SubscriptionPanel } from "@/features/calendar/components/SubscriptionPanel";
import { SupportSection } from "@/features/calendar/components/SupportSection";
import {
  SECTION_DESC_CLASS,
  SECTION_EYEBROW_CLASS,
  SECTION_HEADING_CLASS,
  SECTION_SCROLL_CLASS,
  SITE_SECTIONS,
} from "@/features/calendar/data/site-nav";
import { CATEGORY_GROUPS } from "@/features/calendar/helpers/category-groups";
import { eventsInRange, eventsOnDay, getTurkeyToday } from "@/features/calendar/helpers/event-days";
import { expandEvent } from "@/features/calendar/helpers/expand-events";

export function CalendarPage() {
  const { data: rows } = useSuspenseQuery(eventsQueryOptions);
  const { data: categoryRows } = useSuspenseQuery(categoriesQueryOptions);
  const [mounted, setMounted] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [filterSheetOpen, setFilterSheetOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);
  const [selectedCategorySlugs, setSelectedCategorySlugs] = useState<Set<string>>(
    () => new Set(categoryRows.map((category) => category.slug)),
  );

  function handleEventClick(event: CalendarEvent) {
    setSelectedEvent(event);
    setDialogOpen(true);
  }

  // Ay ızgarası tarayıcının saat dilimine ve ekran genişliğine göre açılır;
  // sunucuda render edilmesi hidrasyonu bozardı. Hero ve abonelik paneli ise
  // Türkiye saatiyle hesaplandığı için sunucuda da aynı çıkar.
  useEffect(() => {
    setMounted(true);
  }, []);

  const events = useMemo<CalendarEvent[]>(() => rows.flatMap(expandEvent), [rows]);
  const today = useMemo(() => getTurkeyToday(), []);
  const todayCount = useMemo(() => eventsOnDay(events, today).length, [events, today]);

  // Kapanış kartları: her kategori grubundan (din, futbol, kültür, tarih)
  // yaklaşan ilk etkinlik; aksi halde maç yoğunluğu yüzünden hepsi futbol çıkıyordu.
  const highlights = useMemo(() => {
    const seenGroups = new Set<string>();
    const picked: CalendarEvent[] = [];
    for (const event of eventsInRange(events, addDays(today, 1), addDays(today, 90))) {
      const slug = event.categories[0]?.slug;
      if (!slug) continue;
      const group = CATEGORY_GROUPS.find((entry) => entry.slugs.includes(slug))?.label ?? slug;
      if (seenGroups.has(group)) continue;
      seenGroups.add(group);
      picked.push(event);
      if (picked.length === 4) break;
    }
    return picked;
  }, [events, today]);

  return (
    <main className="w-full min-w-0 pb-8">
      <section id={SITE_SECTIONS.takvim}>
        <CalendarHero
          events={events}
          today={today}
          todayCount={todayCount}
          eventCount={rows.length}
          categories={categoryRows}
          onEventClick={handleEventClick}
        />
      </section>

      <div className="space-y-28 pt-24 sm:space-y-36 sm:pt-32">
        <div className="reveal px-4">
          <SubscriptionPanel
            categories={categoryRows}
            events={events}
            today={today}
            selectedSlugs={selectedCategorySlugs}
            onSelectedSlugsChange={setSelectedCategorySlugs}
            onEventClick={handleEventClick}
          />
        </div>

        <section id={SITE_SECTIONS.onizleme} className={cn(SECTION_SCROLL_CLASS, "reveal")}>
          <div className="mx-auto mb-10 flex max-w-7xl flex-col gap-3 px-4">
            <p className={SECTION_EYEBROW_CLASS}>Önizleme</p>
            <h2 className={SECTION_HEADING_CLASS}>Abone olmadan önce göz atın</h2>
            <p className={cn(SECTION_DESC_CLASS, "max-w-2xl")}>
              Takviminize düşecek her şey burada. Bir etkinliğe dokunun; açıklamasını, Hicrî
              tarihini ve kaynağını görün.
            </p>
          </div>

          <div className="mx-auto w-full max-w-7xl px-4">
            {mounted ? (
              <div className="flex flex-row items-start gap-3 sm:gap-4 lg:gap-8">
                <CalendarCategorySidebar
                  categories={categoryRows}
                  selectedSlugs={selectedCategorySlugs}
                  onSelectedSlugsChange={setSelectedCategorySlugs}
                  mobileSheetOpen={filterSheetOpen}
                  onMobileSheetOpenChange={setFilterSheetOpen}
                />
                <div className="min-w-0 flex-1">
                  <MonthCalendar
                    events={events}
                    selectedCategorySlugs={selectedCategorySlugs}
                    onEventClick={handleEventClick}
                    toolbarStart={
                      <CalendarCategoryFilterButton
                        selectedCount={selectedCategorySlugs.size}
                        onClick={() => setFilterSheetOpen(true)}
                      />
                    }
                  />
                </div>
              </div>
            ) : (
              <div className="h-[640px] animate-pulse rounded-2xl bg-card" aria-hidden />
            )}
          </div>
        </section>

        <div className="reveal border-y border-border/60 bg-card/40 px-4 py-24 sm:py-32">
          <HowToSubscribeSection />
        </div>

        <div className="reveal px-4">
          <FaqSection />
        </div>

        <div className="reveal px-4">
          <ClosingCta highlights={highlights} />
        </div>

        <div className="reveal px-4">
          <SupportSection />
        </div>
      </div>

      <EventDetailDialog open={dialogOpen} onOpenChange={setDialogOpen} event={selectedEvent} />
    </main>
  );
}
