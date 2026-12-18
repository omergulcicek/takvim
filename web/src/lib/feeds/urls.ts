import { ALARM_QUERY_PARAM } from "@/lib/feeds/alarm";
import type { AlarmMinutes } from "@/lib/feeds/alarm";
import { toAbsoluteUrl } from "@/lib/site-url";

/** Builds the query string in a fixed order (`k`, then `alarm`) so one selection maps to one cached address. */
function withQuery(path: string, params: { k?: string; alarm?: AlarmMinutes | null }): string {
  const search = new URLSearchParams();
  if (params.k) search.set("k", params.k);
  if (params.alarm != null) search.set(ALARM_QUERY_PARAM, String(params.alarm));
  const query = search.toString();
  return query ? `${path}?${query}` : path;
}

export function buildAllFeedPath(alarm?: AlarmMinutes | null): string {
  return withQuery("/feeds/all.ics", { alarm });
}

export function buildCategoryFeedPath(slug: string, alarm?: AlarmMinutes | null): string {
  return withQuery(`/feeds/${encodeURIComponent(slug)}.ics`, { alarm });
}

export function buildSubscribeFeedPath(slugs: string[], alarm?: AlarmMinutes | null): string {
  const sorted = [...slugs].sort((a, b) => a.localeCompare(b, "tr"));
  return withQuery("/feeds/subscribe.ics", { k: sorted.join(","), alarm });
}

export function buildAllFeedUrl(origin?: string, alarm?: AlarmMinutes | null): string {
  return toAbsoluteUrl(buildAllFeedPath(alarm), origin);
}

export function buildCategoryFeedUrl(slug: string, alarm?: AlarmMinutes | null): string {
  return toAbsoluteUrl(buildCategoryFeedPath(slug, alarm));
}

export function buildSubscribeFeedUrl(
  slugs: string[],
  origin?: string,
  alarm?: AlarmMinutes | null,
): string {
  if (slugs.length === 0) return "";
  return toAbsoluteUrl(buildSubscribeFeedPath(slugs, alarm), origin);
}

export function resolveSubscribeFeedUrl(
  selectedSlugs: string[],
  allSlugs: string[],
  origin?: string,
  alarm?: AlarmMinutes | null,
): string {
  if (selectedSlugs.length === 0) return "";
  if (selectedSlugs.length === allSlugs.length) {
    return buildAllFeedUrl(origin, alarm);
  }
  return buildSubscribeFeedUrl(selectedSlugs, origin, alarm);
}
