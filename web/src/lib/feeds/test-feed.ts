import type { CategoryRow } from "@/features/calendar/api/categories";
import type { EventRow } from "@/features/calendar/api/events";

/**
 * A reminder test calendar built in code, never stored in the database. Its feed (`/feeds/test.ics`) answers in every
 * environment so it can be tried on a real phone, but it is unlisted: the category and its events join the site's
 * lists only under `vite dev` (`import.meta.env.DEV`), so production visitors never see it.
 */
export const TEST_CATEGORY: CategoryRow = {
  id: "test",
  slug: "test",
  name: "Test",
  desc: "Hatırlatma denemesi için; canlı sitede listelenmez.",
};

const ISTANBUL_UTC_OFFSET_HOURS = 3;
const ISTANBUL_OFFSET = "+03:00";
const MATCH_DURATION_MINUTES = 105;
/** A test match every half hour, so there is always one starting soon enough to try a reminder. */
const SLOT_MINUTES = 30;
const FIRST_SLOT_HOUR = 8;

/** The date in Istanbul as YYYY-MM-DD, shifted by `dayOffset` days. */
function istanbulDate(now: Date, dayOffset: number): string {
  const shifted = new Date(
    now.getTime() + (ISTANBUL_UTC_OFFSET_HOURS * 60 + dayOffset * 24 * 60) * 60_000,
  );
  return shifted.toISOString().slice(0, 10);
}

function testCategoryRef(): EventRow["categories"] {
  return [
    { category: { slug: TEST_CATEGORY.slug, name: TEST_CATEGORY.name, desc: TEST_CATEGORY.desc } },
  ];
}

function baseRow(
  id: string,
  title: string,
): Omit<EventRow, "start_date" | "end_date" | "is_all_day"> {
  return {
    id,
    title,
    description: "Hatırlatma testi.",
    location: null,
    source_url: null,
    occurrence_date: null,
    recurrence: "none",
    calendar_system: "gregorian",
    hijri_month: null,
    hijri_day: null,
    hijri_end_month: null,
    hijri_end_day: null,
    hijri_rule: null,
    gregorian_dates: null,
    categories: testCategoryRef(),
    subject: null,
  };
}

function dayRows(date: string): EventRow[] {
  const rows: EventRow[] = [];
  for (let minutes = FIRST_SLOT_HOUR * 60; minutes < 24 * 60; minutes += SLOT_MINUTES) {
    const time = `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
    const start = `${date}T${time}:00${ISTANBUL_OFFSET}`;
    rows.push({
      // Stable per date and time, so a refresh keeps the same UIDs.
      ...baseRow(`test-${date}-${time.replace(":", "")}`, `Test maçı ${time}`),
      start_date: start,
      end_date: new Date(new Date(start).getTime() + MATCH_DURATION_MINUTES * 60_000).toISOString(),
      is_all_day: false,
    });
  }
  rows.push({
    ...baseRow(`test-${date}-allday`, "Test günü (tüm gün, hatırlatma yok)"),
    start_date: `${date}T00:00:00${ISTANBUL_OFFSET}`,
    end_date: null,
    is_all_day: true,
  });
  return rows;
}

/** Today's and tomorrow's test events in Istanbul time. */
export function buildTestEventRows(now: Date = new Date()): EventRow[] {
  return [0, 1].flatMap((dayOffset) => dayRows(istanbulDate(now, dayOffset)));
}

export function withTestCategory(rows: CategoryRow[]): CategoryRow[] {
  return [...rows, TEST_CATEGORY];
}

export function withTestEvents(rows: EventRow[], now: Date = new Date()): EventRow[] {
  return [...rows, ...buildTestEventRows(now)];
}
