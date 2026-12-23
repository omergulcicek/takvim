import { useEffect, useMemo, useState } from "react";

import type { AlarmMinutes } from "@/lib/feeds/alarm";
import {
  buildAppleSubscribeUrl,
  buildGoogleSubscribeUrl,
  buildOutlookSubscribeUrl,
} from "@/lib/feeds/calendar-app-urls";
import { resolveSubscribeFeedUrl } from "@/lib/feeds/urls";
import { DEFAULT_SITE_URL } from "@/lib/site-url";

import type { CategoryRow } from "@/features/calendar/api/categories";
import type { CalendarEvent } from "@/features/calendar/types/calendar-event.types";

const DEFAULT_CALENDAR_NAME = "Takvim";

/** The feed address of a selection and the link that opens it in each calendar app. */
export function useSubscription(
  categories: CategoryRow[],
  events: CalendarEvent[],
  selectedSlugs: ReadonlySet<string>,
) {
  const [alarm, setAlarm] = useState<AlarmMinutes | null>(null);
  // The first render uses the live address on both sides so it hydrates; then the page's own origin takes over,
  // so localhost and preview deployments subscribe to themselves.
  const [origin, setOrigin] = useState(DEFAULT_SITE_URL);

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  // Only timed events (matches) can carry a reminder.
  const hasTimedEvents = useMemo(
    () =>
      events.some(
        (event) =>
          !event.allDay &&
          event.categories.some((category) => category.slug && selectedSlugs.has(category.slug)),
      ),
    [events, selectedSlugs],
  );
  const effectiveAlarm = hasTimedEvents ? alarm : null;

  const selected = categories.filter((category) => selectedSlugs.has(category.slug));
  const feedUrl = resolveSubscribeFeedUrl(
    selected.map((category) => category.slug),
    categories.map((category) => category.slug),
    origin,
    effectiveAlarm,
  );
  const calendarName = (selected.length === 1 ? selected[0]?.name : null) ?? DEFAULT_CALENDAR_NAME;

  return {
    feedUrl,
    links: feedUrl
      ? {
          apple: buildAppleSubscribeUrl(feedUrl),
          google: buildGoogleSubscribeUrl(feedUrl),
          outlook: buildOutlookSubscribeUrl(feedUrl, calendarName),
        }
      : null,
    alarm: effectiveAlarm,
    setAlarm,
    hasTimedEvents,
  };
}
