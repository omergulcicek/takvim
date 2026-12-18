import { createFileRoute } from "@tanstack/react-router";

import { ALARM_QUERY_PARAM, parseAlarmMinutes } from "@/lib/feeds/alarm";
import {
  buildCategoryFeedResponse,
  buildTestFeedResponse,
} from "@/lib/feeds/build-feed-response.server";
import { normalizeCategorySlugs } from "@/lib/feeds/category-slugs";
import { createFeedRedirect } from "@/lib/feeds/ics";
import { fetchCategoryRows, resolveFeedSlugs } from "@/lib/feeds/load-feed-events.server";
import { TEST_CATEGORY } from "@/lib/feeds/test-feed";
import { buildAllFeedPath, buildCategoryFeedPath, buildSubscribeFeedPath } from "@/lib/feeds/urls";

/** Whether the request already uses the one canonical address of its feed (one CDN copy per feed). */
function isCanonical(url: URL, canonical: string): boolean {
  return `${url.pathname}${url.search}` === canonical;
}

export const Route = createFileRoute("/feeds/$")({
  server: {
    handlers: {
      GET: async ({ params, request }) => {
        const feedName = params._splat?.trim() ?? "";
        const url = new URL(request.url);
        // An unknown value is dropped by the canonical redirect rather than rejected: a calendar app fails
        // silently on an error, while a feed without reminders still works.
        const alarm = parseAlarmMinutes(url.searchParams.get(ALARM_QUERY_PARAM));

        if (feedName === "all.ics") {
          const canonical = buildAllFeedPath(alarm);
          if (!isCanonical(url, canonical)) {
            return createFeedRedirect(canonical);
          }
          return buildCategoryFeedResponse("all", request, alarm);
        }

        if (feedName === "subscribe.ics") {
          const requested = normalizeCategorySlugs(url.searchParams.get("k"));

          if (requested.length === 0) {
            return new Response("En az bir kategori seçin (?k=slug1,slug2).", {
              status: 400,
            });
          }

          const { slugs, invalid } = await resolveFeedSlugs(requested);
          if (invalid.length > 0 || slugs.length === 0) {
            return new Response("Geçersiz kategori slug değeri.", {
              status: 400,
            });
          }

          const categories = await fetchCategoryRows();
          const knownSlugs = categories.map((category) => category.slug);
          const isAllSelected =
            slugs.length === knownSlugs.length && knownSlugs.every((slug) => slugs.includes(slug));

          if (isAllSelected) {
            return createFeedRedirect(buildAllFeedPath(alarm));
          }

          // One address per selection: every order and spelling of the same categories shares one cached copy.
          const canonical = buildSubscribeFeedPath(slugs, alarm);
          if (!isCanonical(url, canonical)) {
            return createFeedRedirect(canonical);
          }

          return buildCategoryFeedResponse(slugs, request, alarm);
        }

        if (feedName === `${TEST_CATEGORY.slug}.ics`) {
          const canonical = buildCategoryFeedPath(TEST_CATEGORY.slug, alarm);
          if (!isCanonical(url, canonical)) {
            return createFeedRedirect(canonical);
          }
          return buildTestFeedResponse(request, alarm);
        }

        if (feedName.endsWith(".ics")) {
          const slug = feedName.slice(0, -".ics".length);
          const { slugs, invalid } = await resolveFeedSlugs([slug]);
          if (invalid.length > 0 || slugs.length === 0) {
            return new Response("Kategori bulunamadı.", { status: 404 });
          }

          const canonical = buildCategoryFeedPath(slugs[0] ?? slug, alarm);
          if (!isCanonical(url, canonical)) {
            return createFeedRedirect(canonical);
          }

          return buildCategoryFeedResponse(slugs, request, alarm);
        }

        return new Response("Feed bulunamadı.", { status: 404 });
      },
    },
  },
});
