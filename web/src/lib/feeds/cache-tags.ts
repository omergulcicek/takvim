/**
 * CDN cache tags for the calendar feeds. A feed carries one tag per category it contains, so editing a category's
 * events purges only the feeds that include it. The database triggers (`takvim.enqueue_feed_cache_tags`) build the same
 * names; keep both in step.
 */
export const FEEDS_CACHE_TAG = "feeds";

/** Purged on every change, since `all.ics` (and the redirects) depend on every category. */
export const ALL_FEEDS_CACHE_TAG = "feed-all";

export function categoryCacheTag(slug: string): string {
  return `feed-${slug}`;
}

/** Tags of a feed built from these categories; `"all"` stands for `all.ics`. */
export function feedCacheTags(categorySlugs: readonly string[] | "all"): string[] {
  if (categorySlugs === "all") return [FEEDS_CACHE_TAG, ALL_FEEDS_CACHE_TAG];
  return [FEEDS_CACHE_TAG, ...categorySlugs.map(categoryCacheTag)];
}
