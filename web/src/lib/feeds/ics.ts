import { createHash } from "node:crypto";

import { addDays, startOfDay } from "date-fns";

import { getSiteHostname, getSiteUrl } from "@/lib/site-url";

import type { CalendarEvent } from "@/features/calendar/components/MonthCalendar";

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

function calendarEventToLines(event: CalendarEvent, hostname: string, dtStamp: string): string[] {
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

  lines.push("END:VEVENT");
  return lines;
}

export function serializeCalendarFeed(events: CalendarEvent[], calName: string): string {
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
    lines.push(...calendarEventToLines(event, hostname, dtStamp));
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
 * only on a cache miss. After editing events, purge it with `vercel cache invalidate --tag feeds`; a deploy also
 * starts a fresh cache.
 */
export const FEED_CDN_HEADERS = {
  "Vercel-CDN-Cache-Control": "max-age=31536000",
  "Vercel-Cache-Tag": "feeds",
} as const;

/** A permanent redirect the CDN keeps with the feeds, so a repeated legacy address never reaches the function. */
export function createFeedRedirect(location: string): Response {
  return new Response(null, {
    status: 308,
    headers: { Location: location, ...FEED_CDN_HEADERS },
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
): Response {
  const body = serializeCalendarFeed(events, calName);
  // DTSTAMP is the generation time, so it is left out: the tag changes only when the events do.
  const etag = `"${createHash("sha1")
    .update(body.replace(/^DTSTAMP:.*$/gm, ""))
    .digest("base64url")}"`;
  const headers = {
    "Cache-Control": FEED_CLIENT_CACHE_CONTROL,
    ETag: etag,
    ...FEED_CDN_HEADERS,
  };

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
