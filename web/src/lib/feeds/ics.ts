import { createHash } from "node:crypto";

import { addDays, startOfDay } from "date-fns";

import type { AlarmMinutes } from "@/lib/feeds/alarm";
import { ALL_FEEDS_CACHE_TAG, FEEDS_CACHE_TAG } from "@/lib/feeds/cache-tags";
import { getSiteHostname, getSiteUrl } from "@/lib/site-url";

import type { CalendarEvent } from "@/features/calendar/types/calendar-event.types";

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,");
}

function formatIcsUtcStamp(date: Date): string {
  return date
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}Z$/, "Z");
}

function formatIcsDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}${month}${day}`;
}

function formatIcsDateTime(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const seconds = String(date.getSeconds()).padStart(2, "0");
  return `${year}${month}${day}T${hours}${minutes}${seconds}`;
}

function foldIcsLine(line: string): string {
  const maxLength = 75;
  if (line.length <= maxLength) return line;

  const chunks: string[] = [line.slice(0, maxLength)];
  let offset = maxLength;
  while (offset < line.length) {
    chunks.push(` ${line.slice(offset, offset + maxLength - 1)}`);
    offset += maxLength - 1;
  }
  return chunks.join("\r\n");
}

function buildDescription(event: CalendarEvent): string | null {
  return event.description ?? null;
}

/**
 * A display reminder before a timed event. All-day events get none: an offset there counts back from midnight
 * and would fire the evening before.
 */
function alarmToLines(event: CalendarEvent, alarm: AlarmMinutes | null): string[] {
  if (alarm == null || event.allDay) return [];
  return [
    "BEGIN:VALARM",
    "ACTION:DISPLAY",
    `DESCRIPTION:${escapeIcsText(event.title)}`,
    `TRIGGER:-PT${alarm}M`,
    "END:VALARM",
  ];
}

function calendarEventToLines(
  event: CalendarEvent,
  hostname: string,
  dtStamp: string,
  alarm: AlarmMinutes | null,
): string[] {
  const lines = ["BEGIN:VEVENT"];
  lines.push(`UID:${escapeIcsText(`${event.id}@${hostname}`)}`);
  lines.push(`DTSTAMP:${dtStamp}`);
  lines.push(`SUMMARY:${escapeIcsText(event.title)}`);

  const description = buildDescription(event);
  if (description) {
    lines.push(`DESCRIPTION:${escapeIcsText(description)}`);
  }

  if (event.location) {
    lines.push(`LOCATION:${escapeIcsText(event.location)}`);
  }

  if (event.sourceUrl) {
    lines.push(`URL:${escapeIcsText(event.sourceUrl)}`);
  }

  if (event.categories.length > 0) {
    const categoryNames = event.categories.map((c) => c.name).filter(Boolean);
    if (categoryNames.length > 0) {
      lines.push(`CATEGORIES:${escapeIcsText(categoryNames.join(","))}`);
    }
  }

  if (event.allDay) {
    // Match the web calendar: place all-day events by occurrence start/end.
    const rangeStart = startOfDay(event.start);
    const rangeEnd = startOfDay(event.end);
    const dtEndExclusive = addDays(rangeEnd, 1);
    lines.push(`DTSTART;VALUE=DATE:${formatIcsDate(rangeStart)}`);
    lines.push(`DTEND;VALUE=DATE:${formatIcsDate(dtEndExclusive)}`);
  } else {
    lines.push(`DTSTART;TZID=Europe/Istanbul:${formatIcsDateTime(event.start)}`);
    lines.push(`DTEND;TZID=Europe/Istanbul:${formatIcsDateTime(event.end)}`);
  }

  lines.push(...alarmToLines(event, alarm));
  lines.push("END:VEVENT");
  return lines;
}

export function serializeCalendarFeed(
  events: CalendarEvent[],
  calName: string,
  alarm: AlarmMinutes | null = null,
): string {
  const hostname = getSiteHostname();
  const dtStamp = formatIcsUtcStamp(new Date());
  const siteUrl = getSiteUrl();

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    `PRODID:-//${hostname}//Takvim//TR`,
    `X-WR-CALNAME:${escapeIcsText(calName)}`,
    `X-WR-TIMEZONE:Europe/Istanbul`,
    "BEGIN:VTIMEZONE",
    "TZID:Europe/Istanbul",
    "X-LIC-LOCATION:Europe/Istanbul",
    "BEGIN:STANDARD",
    "TZOFFSETFROM:+0300",
    "TZOFFSETTO:+0300",
    "TZNAME:+03",
    "DTSTART:19700101T000000",
    "END:STANDARD",
    "END:VTIMEZONE",
  ];

  for (const event of events) {
    lines.push(...calendarEventToLines(event, hostname, dtStamp, alarm));
  }

  lines.push(`SOURCE:${escapeIcsText(siteUrl)}`);
  lines.push("REFRESH-INTERVAL;VALUE=DURATION:PT6H");
  lines.push("X-PUBLISHED-TTL:PT6H");
  lines.push("END:VCALENDAR");

  return lines.map(foldIcsLine).join("\r\n") + "\r\n";
}

export function buildFeedFilename(categorySlugs: string[] | "all"): string {
  if (categorySlugs === "all") return "all.ics";
  if (categorySlugs.length === 1) return `${categorySlugs[0]}.ics`;
  return "subscribe.ics";
}

/** Calendar apps refetch on their own schedule; an hour keeps their copy fresh enough. */
const FEED_CLIENT_CACHE_CONTROL = "public, max-age=3600";

/**
 * Events change rarely, so Vercel's CDN keeps each feed (and each feed redirect) for a year and Supabase is read
 * only on a cache miss. After an edit, database triggers call `/api/feed-cache-purge`, which purges the tags of the touched categories (see `cache-tags.ts`);
 * `vercel cache invalidate --tag feeds` purges every feed by hand, and a deploy also starts a fresh cache.
 */
function feedCdnHeaders(tags: readonly string[]): Record<string, string> {
  return {
    "Vercel-CDN-Cache-Control": "max-age=31536000",
    "Vercel-Cache-Tag": tags.join(","),
  };
}

/** `cacheTags: null` keeps a feed out of every cache (the test feed changes with the clock). */
function feedCacheHeaders(cacheTags: readonly string[] | null): Record<string, string> {
  if (cacheTags == null) {
    return { "Cache-Control": "no-store", "Vercel-CDN-Cache-Control": "no-store" };
  }
  return { "Cache-Control": FEED_CLIENT_CACHE_CONTROL, ...feedCdnHeaders(cacheTags) };
}

/** A permanent redirect the CDN keeps with the feeds, so a repeated legacy address never reaches the function. */
export function createFeedRedirect(location: string): Response {
  return new Response(null, {
    status: 308,
    // Where a selection redirects depends on the category list, which every purge covers through `feed-all`.
    headers: { Location: location, ...feedCdnHeaders([FEEDS_CACHE_TAG, ALL_FEEDS_CACHE_TAG]) },
  });
}

/** Whether the client already holds this exact feed, so a body-less 304 is enough. */
function matchesEtag(request: Request, etag: string): boolean {
  const header = request.headers.get("If-None-Match");
  if (!header) return false;
  return header.split(",").some((tag) => tag.trim().replace(/^W\//, "") === etag);
}

export function createCalendarFeedResponse(
  events: CalendarEvent[],
  calName: string,
  filename: string,
  request: Request,
  cacheTags: readonly string[] | null,
  alarm: AlarmMinutes | null = null,
): Response {
  const body = serializeCalendarFeed(events, calName, alarm);
  // DTSTAMP is the generation time, so it is left out: the tag changes only when the events do.
  const etag = `"${createHash("sha1")
    .update(body.replace(/^DTSTAMP:.*$/gm, ""))
    .digest("base64url")}"`;
  const headers = { ETag: etag, ...feedCacheHeaders(cacheTags) };

  if (matchesEtag(request, etag)) {
    return new Response(null, { status: 304, headers });
  }

  return new Response(body, {
    headers: {
      ...headers,
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `inline; filename="${filename}"`,
    },
  });
}
