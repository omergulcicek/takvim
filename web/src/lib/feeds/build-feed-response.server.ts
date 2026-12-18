import type { AlarmMinutes } from "@/lib/feeds/alarm";
import { feedCacheTags } from "@/lib/feeds/cache-tags";
import { buildFeedFilename, createCalendarFeedResponse } from "@/lib/feeds/ics";
import { loadFeedEvents } from "@/lib/feeds/load-feed-events.server";
import { buildTestEventRows, TEST_CATEGORY } from "@/lib/feeds/test-feed";

import { expandEvent } from "@/features/calendar/helpers/expand-events";

export async function buildCategoryFeedResponse(
  categorySlugs: string[] | "all",
  request: Request,
  alarm: AlarmMinutes | null = null,
): Promise<Response> {
  const { events, calName } = await loadFeedEvents(categorySlugs);
  return createCalendarFeedResponse(
    events,
    calName,
    buildFeedFilename(categorySlugs),
    request,
    feedCacheTags(categorySlugs),
    alarm,
  );
}

/** The unlisted reminder test feed: built from code, never cached, available in every environment. */
export function buildTestFeedResponse(
  request: Request,
  alarm: AlarmMinutes | null = null,
): Response {
  const events = buildTestEventRows()
    .flatMap(expandEvent)
    .sort((a, b) => a.start.getTime() - b.start.getTime());
  return createCalendarFeedResponse(
    events,
    TEST_CATEGORY.name,
    buildFeedFilename([TEST_CATEGORY.slug]),
    request,
    null,
    alarm,
  );
}
