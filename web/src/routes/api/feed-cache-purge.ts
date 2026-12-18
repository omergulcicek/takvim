import { createFileRoute } from "@tanstack/react-router";

import { dangerouslyDeleteByTag } from "@vercel/functions";

import { getSupabaseServerClient } from "@/lib/supabase/server";

/**
 * Called by the database (pg_net) after a calendar edit commits. The tags come from the database, never from the
 * request, so a stray call can only re-purge feeds that were edited in the last few minutes. The purge runs through
 * the Vercel Functions runtime, so no Vercel token is stored anywhere.
 */
export const Route = createFileRoute("/api/feed-cache-purge")({
  server: {
    handlers: {
      POST: async () => {
        const supabase = getSupabaseServerClient();
        const { data, error } = await supabase.rpc("recent_feed_cache_purge_tags");

        if (error) {
          return Response.json({ error: error.message }, { status: 500 });
        }

        const tags = (data as string[] | null) ?? [];
        if (tags.length > 0) {
          // A deadline of zero serves the next request fresh, so a corrected kickoff reaches the subscriber's very
          // next refresh instead of the one after.
          await dangerouslyDeleteByTag(tags, { revalidationDeadlineSeconds: 0 });
        }

        return Response.json({ purged: tags }, { headers: { "Cache-Control": "no-store" } });
      },
    },
  },
});
