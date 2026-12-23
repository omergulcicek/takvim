import type { CSSProperties } from "react";

import {
  addDays,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isSameMonth,
  startOfMonth,
  startOfWeek,
} from "date-fns";
import { tr } from "date-fns/locale";
import { AnimatePresence, motion } from "framer-motion";

import { Sticker } from "@/features/calendar/components/Sticker";
import type { StickerName } from "@/features/calendar/constants/stickers.constants";
import { eventFirstDay, eventsInRange, eventsOnDay } from "@/features/calendar/helpers/event-days";
import { getDaySticker } from "@/features/calendar/helpers/stickers";
import type { CalendarEvent } from "@/features/calendar/types/calendar-event.types";

const WEEKDAYS = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"] as const;
const WEEK = { weekStartsOn: 1 } as const;
const MIN_CELLS = 35;
const MAX_CELLS = 42;
/** Degrees, as if put on by hand. Picked by the day so the server and the browser agree. */
const TILTS = [-5, 4, -3, 6, -6, 3, 5] as const;
/** Stickers move one after the other, each in its own second of the cycle in `planner.css`. */
const IDLE_TURNS = 8;

type PlannerPageProps = {
  month: Date;
  today: Date;
  events: CalendarEvent[];
  selectedSlugs: ReadonlySet<string>;
  selectedDay: Date | null;
  onSelectDay: (day: Date) => void;
};

function getMonthDays(month: Date): Date[] {
  const first = startOfWeek(startOfMonth(month), WEEK);
  const last = endOfWeek(endOfMonth(month), WEEK);
  const cells = addDays(first, MIN_CELLS) <= last ? MAX_CELLS : MIN_CELLS;
  return Array.from({ length: cells }, (_, index) => addDays(first, index));
}

/** One month of the planner. Every day with a selected event carries a sticker. */
export function PlannerPage({
  month,
  today,
  events,
  selectedSlugs,
  selectedDay,
  onSelectDay,
}: PlannerPageProps) {
  const days = getMonthDays(month);
  const monthEvents = eventsInRange(events, startOfMonth(month), endOfMonth(month));

  return (
    <div className="planner-page" style={{ "--weeks": days.length / 7 } as CSSProperties}>
      <p className="planner-title">
        {format(month, "LLLL", { locale: tr })}{" "}
        <span className="planner-year">{format(month, "yyyy")}</span>
      </p>
      <div className="planner-weekdays" aria-hidden>
        {WEEKDAYS.map((weekday) => (
          <span key={weekday}>{weekday}</span>
        ))}
      </div>
      <div className="planner-days">
        {days.map((day) =>
          isSameMonth(day, month) ? (
            <PlannerDay
              key={format(day, "yyyy-MM-dd")}
              day={day}
              isToday={isSameDay(day, today)}
              isSelected={selectedDay != null && isSameDay(day, selectedDay)}
              events={eventsOnDay(monthEvents, day)}
              selectedSlugs={selectedSlugs}
              onSelect={onSelectDay}
            />
          ) : (
            <span key={format(day, "yyyy-MM-dd")} className="planner-day" data-outside aria-hidden>
              <span className="planner-number">{day.getDate()}</span>
            </span>
          ),
        )}
      </div>
    </div>
  );
}

type PlannerDayProps = {
  day: Date;
  isToday: boolean;
  isSelected: boolean;
  events: CalendarEvent[];
  selectedSlugs: ReadonlySet<string>;
  onSelect: (day: Date) => void;
};

function PlannerDay({
  day,
  isToday,
  isSelected,
  events,
  selectedSlugs,
  onSelect,
}: PlannerDayProps) {
  const number = day.getDate();
  // A week or a feast gets its sticker on the first day only; the days after it get a dot.
  const starting = events.filter((event) => isSameDay(eventFirstDay(event), day));
  const sticker = getDaySticker(starting, selectedSlugs);
  const label = `${format(day, "d MMMM EEEE", { locale: tr })}, ${
    events.length > 0 ? `${events.length} etkinlik` : "etkinlik yok"
  }`;

  return (
    <button
      type="button"
      className="planner-day"
      style={{ "--day": number } as CSSProperties}
      data-today={isToday || undefined}
      data-continues={(events.length > 0 && sticker == null) || undefined}
      data-stuck={sticker != null || undefined}
      aria-label={label}
      aria-current={isToday ? "date" : undefined}
      aria-pressed={isSelected}
      onClick={() => onSelect(day)}
    >
      <span className="planner-number">{number}</span>
      <AnimatePresence initial={false}>
        {sticker ? <DaySticker key={sticker} name={sticker} number={number} /> : null}
      </AnimatePresence>
    </button>
  );
}

function DaySticker({ name, number }: { name: StickerName; number: number }) {
  return (
    <motion.span
      className="planner-sticker"
      style={
        {
          "--tilt": `${TILTS[number % TILTS.length] ?? 0}deg`,
          "--turn": (number * 3) % IDLE_TURNS,
        } as CSSProperties
      }
      exit={{ opacity: 0, scale: 0.6, transition: { duration: 0.16 } }}
    >
      <Sticker name={name} />
      <span className="planner-badge">{number}</span>
    </motion.span>
  );
}
