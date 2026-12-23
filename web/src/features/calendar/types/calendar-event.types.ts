import type { HijriDateFields } from "@/lib/hijri/hijri-date";

export type CalendarEvent = {
  id: string;
  title: string;
  start: Date;
  end: Date;
  /** The real range of a longer event such as a war; `start`/`end` hold when it is missing. */
  displayStart?: Date;
  displayEnd?: Date;
  allDay?: boolean;
  categories: { slug: string | null; name: string | null; desc?: string | null }[];
  description?: string | null;
  location?: string | null;
  sourceUrl?: string | null;
  hijri?: HijriDateFields | null;
};
