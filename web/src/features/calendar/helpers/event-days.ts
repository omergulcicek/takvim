import { isWithinInterval, startOfDay } from "date-fns";

import type { CalendarEvent } from "@/features/calendar/components/MonthCalendar";

const DAY_MS = 86_400_000;

/**
 * Saatli ve bir günden kısa süren etkinlikler (ör. 22:30 maçı) gece yarısını
 * geçse de yalnızca başladığı güne aittir. Aksi halde maç ertesi güne de
 * yazılıyor, listede saat yerine "2 Ara – 3 Ara" görünüyordu.
 */
export function isShortTimedEvent(event: Pick<CalendarEvent, "allDay" | "start" | "end">): boolean {
  return !event.allDay && event.end.getTime() - event.start.getTime() < DAY_MS;
}

export function eventFirstDay(event: CalendarEvent): Date {
  return startOfDay(event.start);
}

export function eventLastDay(event: CalendarEvent): Date {
  return isShortTimedEvent(event) ? startOfDay(event.start) : startOfDay(event.end);
}

export function eventTouchesDay(event: CalendarEvent, day: Date): boolean {
  return isWithinInterval(startOfDay(day), {
    start: eventFirstDay(event),
    end: eventLastDay(event),
  });
}

/** Tüm gün olanlar önce, sonra başlangıç saatine göre. */
export function compareEventsInDay(a: CalendarEvent, b: CalendarEvent): number {
  if (!!a.allDay !== !!b.allDay) return a.allDay ? -1 : 1;
  const byStart = a.start.getTime() - b.start.getTime();
  if (byStart !== 0) return byStart;
  return a.title.localeCompare(b.title, "tr");
}

export function eventsOnDay(events: CalendarEvent[], day: Date): CalendarEvent[] {
  return events.filter((event) => eventTouchesDay(event, day)).sort(compareEventsInDay);
}

/**
 * Türkiye saatine göre bugünün tarihi (yerel gece yarısı). Sunucu UTC'de
 * çalıştığı için `new Date()` gece 00:00–03:00 arasında dünü verirdi; bu sayede
 * sunucu ve tarayıcı aynı günü render eder.
 */
export function getTurkeyToday(now: Date = new Date()): Date {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Istanbul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const read = (type: Intl.DateTimeFormatPartTypes) =>
    Number(parts.find((part) => part.type === type)?.value);
  return new Date(read("year"), read("month") - 1, read("day"));
}

/** Savaş, hafta gibi gerçekten birden fazla güne yayılan etkinlikler. */
export function isMultiDayEvent(event: CalendarEvent): boolean {
  if (isShortTimedEvent(event)) return false;
  const start = event.displayStart ?? event.start;
  const end = event.displayEnd ?? event.end;
  return startOfDay(start).getTime() !== startOfDay(end).getTime();
}

export function eventsInRange(
  events: CalendarEvent[],
  rangeStart: Date,
  rangeEnd: Date,
): CalendarEvent[] {
  const start = startOfDay(rangeStart);
  const end = startOfDay(rangeEnd);
  return events
    .filter((event) => eventFirstDay(event) <= end && eventLastDay(event) >= start)
    .sort((a, b) => {
      const byStart = a.start.getTime() - b.start.getTime();
      if (byStart !== 0) return byStart;
      return compareEventsInDay(a, b);
    });
}
