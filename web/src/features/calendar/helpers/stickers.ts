import { STICKER_PRIORITY } from "@/features/calendar/constants/category-groups.constants";
import { isStickerName } from "@/features/calendar/constants/stickers.constants";
import type { StickerName } from "@/features/calendar/constants/stickers.constants";
import type { CalendarEvent } from "@/features/calendar/types/calendar-event.types";

export function getCategorySticker(slug: string | null | undefined): StickerName {
  return slug && isStickerName(slug) ? slug : "other";
}

function priorityOf(slug: string | null): number {
  const index = STICKER_PRIORITY.indexOf(slug ?? "");
  return index === -1 ? STICKER_PRIORITY.length : index;
}

/** An event in several categories (a derby) takes the first selected one's tile. */
function leadSlug(event: CalendarEvent, selected: ReadonlySet<string>): string | null {
  const slugs = event.categories
    .map((category) => category.slug)
    .filter((slug) => slug != null && selected.has(slug));
  return slugs.sort((a, b) => priorityOf(a) - priorityOf(b))[0] ?? null;
}

export function getEventSticker(event: CalendarEvent, selected: ReadonlySet<string>): StickerName {
  if (event.title === "Ramazan Bayramı") return "candy";
  if (event.title === "Orman Haftası") return "tree";
  return getCategorySticker(leadSlug(event, selected) ?? event.categories[0]?.slug);
}

/** One sticker per day, whatever the number of events, so a full month stays readable. */
export function getDaySticker(
  events: CalendarEvent[],
  selected: ReadonlySet<string>,
): StickerName | null {
  let lead: CalendarEvent | null = null;
  let best = Number.POSITIVE_INFINITY;
  for (const event of events) {
    const priority = priorityOf(leadSlug(event, selected));
    if (priority < best) {
      best = priority;
      lead = event;
    }
  }
  const fallback = lead ?? events[0];
  return fallback ? getEventSticker(fallback, selected) : null;
}
