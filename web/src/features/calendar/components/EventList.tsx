import { addDays, format } from "date-fns";
import { tr } from "date-fns/locale";

import { gregorianToHijriParts } from "@/lib/hijri/hijri-calendar";
import { hijriMonthName } from "@/lib/hijri/hijri-date";

import { Sticker } from "@/features/calendar/components/Sticker";
import { eventsInRange, eventsOnDay } from "@/features/calendar/helpers/event-days";
import { getEventSticker } from "@/features/calendar/helpers/stickers";
import type { CalendarEvent } from "@/features/calendar/types/calendar-event.types";

const UPCOMING_LIMIT = 4;
const UPCOMING_DAYS = 180;

function hijriLabel(day: Date): string {
  const { hy, hm, hd } = gregorianToHijriParts(
    day.getFullYear(),
    day.getMonth() + 1,
    day.getDate(),
  );
  return `${hd} ${hijriMonthName(hm)} ${hy}`;
}

type EventListProps = {
  today: Date;
  events: CalendarEvent[];
  selectedSlugs: ReadonlySet<string>;
  selectedDay: Date | null;
  onEventClick: (event: CalendarEvent) => void;
};

/** What the selection brings: the next few events, or all of the day picked on the planner. */
export function EventList({
  today,
  events,
  selectedSlugs,
  selectedDay,
  onEventClick,
}: EventListProps) {
  const shown = selectedDay
    ? eventsOnDay(events, selectedDay)
    : eventsInRange(events, today, addDays(today, UPCOMING_DAYS)).slice(0, UPCOMING_LIMIT);

  return (
    <section aria-live="polite" className="lg:min-h-56">
      <div className="mb-1 flex items-baseline justify-between gap-3 px-2 text-sm">
        <h2 className="font-medium">
          {selectedDay ? format(selectedDay, "d MMMM EEEE", { locale: tr }) : "Yaklaşanlar"}
        </h2>
        {selectedDay ? (
          <span className="text-muted-foreground">{hijriLabel(selectedDay)}</span>
        ) : null}
      </div>
      {shown.length === 0 ? (
        <p className="px-2 py-2 text-sm text-muted-foreground">
          {selectedDay
            ? "Seçtiğin takvimlerde bu gün için etkinlik yok."
            : "Seçtiğin takvimlerde yaklaşan etkinlik yok."}
        </p>
      ) : (
        <ul>
          {shown.map((event) => (
            <li key={event.id}>
              <button
                type="button"
                onClick={() => onEventClick(event)}
                className="flex w-full items-center gap-3 rounded-lg px-2 py-1.5 text-left text-sm transition-colors duration-150 outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Sticker name={getEventSticker(event, selectedSlugs)} className="size-6 shrink-0" />
                <span className="min-w-0 flex-1 truncate">{event.title}</span>
                <span className="shrink-0 text-muted-foreground tabular-nums">
                  {selectedDay
                    ? event.allDay
                      ? "Tüm gün"
                      : format(event.start, "HH:mm")
                    : format(event.start, "d MMM", { locale: tr })}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
