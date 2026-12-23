import { useMemo, useState } from "react";
import { useSuspenseQuery } from "@tanstack/react-query";

import { cn } from "@/lib/utils";

import { categoriesQueryOptions } from "@/features/calendar/api/categories";
import { eventsQueryOptions } from "@/features/calendar/api/events";
import { CategoryPicker } from "@/features/calendar/components/CategoryPicker";
import { EventDetailDialog } from "@/features/calendar/components/EventDetailDialog";
import { EventList } from "@/features/calendar/components/EventList";
import { FaqSection } from "@/features/calendar/components/FaqSection";
import { FeedApiSection } from "@/features/calendar/components/FeedApiSection";
import { FeedbackSection } from "@/features/calendar/components/FeedbackSection";
import { HowToSubscribeSection } from "@/features/calendar/components/HowToSubscribeSection";
import { Planner } from "@/features/calendar/components/Planner";
import { SubscribeActions } from "@/features/calendar/components/SubscribeActions";
import { DEFAULT_CATEGORY_SLUGS } from "@/features/calendar/constants/category-groups.constants";
import { getTurkeyToday } from "@/features/calendar/helpers/event-days";
import { expandEvent } from "@/features/calendar/helpers/expand-events";
import { getEventSticker } from "@/features/calendar/helpers/stickers";
import { useSubscription } from "@/features/calendar/hooks/use-subscription";
import type { CalendarEvent } from "@/features/calendar/types/calendar-event.types";

export function CalendarPage() {
  const { data: rows } = useSuspenseQuery(eventsQueryOptions);
  const { data: categories } = useSuspenseQuery(categoriesQueryOptions);
  const [selectedSlugs, setSelectedSlugs] = useState<Set<string>>(
    () => new Set(DEFAULT_CATEGORY_SLUGS),
  );
  const [selectedDay, setSelectedDay] = useState<Date | null>(null);
  const [openEvent, setOpenEvent] = useState<CalendarEvent | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const today = useMemo(() => getTurkeyToday(), []);
  const events = useMemo(() => rows.flatMap(expandEvent), [rows]);
  const selectedEvents = useMemo(
    () =>
      events.filter((event) =>
        event.categories.some((category) => category.slug && selectedSlugs.has(category.slug)),
      ),
    [events, selectedSlugs],
  );
  const subscription = useSubscription(categories, events, selectedSlugs);

  function showEvent(event: CalendarEvent) {
    setOpenEvent(event);
    setDialogOpen(true);
  }

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 pb-20 sm:px-6">
      {/* On phones both columns dissolve into one, so the planner comes right under the title. */}
      <div className="flex flex-col gap-8 pt-8 sm:pt-12 lg:grid lg:grid-cols-[--spacing(100)_minmax(0,1fr)] lg:items-start lg:gap-16">
        <div className="contents lg:flex lg:flex-col lg:gap-8">
          <div className="order-1 flex flex-col gap-4">
            <h1 className="font-display text-4xl leading-none font-bold tracking-tight text-balance sm:text-[2.75rem]">
              Takvimin kendini doldursun.
            </h1>
            <p className="max-w-md text-pretty text-muted-foreground">
              Ücretsiz takvim aboneliği. Dini günleri, yıl dönümlerini ve maçları seç, kullandığın
              takvime eklensin. Kayıt ve reklam yok.
            </p>
          </div>
          <section
            id="abonelik"
            aria-label="Takvimini oluştur"
            className="order-3 flex scroll-mt-20 flex-col gap-6"
          >
            <CategoryPicker
              categories={categories}
              selectedSlugs={selectedSlugs}
              onChange={setSelectedSlugs}
            />
            <SubscribeActions subscription={subscription} selectedCount={selectedSlugs.size} />
          </section>
        </div>
        <div className="contents lg:flex lg:flex-col lg:gap-6">
          <div className="order-2 mx-auto w-full max-w-84 sm:max-w-sm lg:max-w-none">
            <Planner
              today={today}
              events={selectedEvents}
              selectedSlugs={selectedSlugs}
              selectedDay={selectedDay}
              onSelectDay={setSelectedDay}
            />
          </div>
          {/* On phones the list waits for a tapped day, so the picker stays close to the planner. */}
          <div className={cn("order-2", selectedDay == null && "max-lg:hidden")}>
            <EventList
              today={today}
              events={selectedEvents}
              selectedSlugs={selectedSlugs}
              selectedDay={selectedDay}
              onEventClick={showEvent}
            />
          </div>
        </div>
      </div>

      <div className="mt-20 flex flex-col gap-16 sm:mt-28 sm:gap-24">
        <HowToSubscribeSection />
        <FeedbackSection />
        <FaqSection />
        <FeedApiSection categories={categories} />
      </div>

      <EventDetailDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        event={openEvent}
        sticker={openEvent ? getEventSticker(openEvent, selectedSlugs) : null}
      />
    </main>
  );
}
