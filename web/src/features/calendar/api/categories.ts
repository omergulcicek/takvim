import { queryOptions } from "@tanstack/react-query";
import { createServerFn } from "@tanstack/react-start";

import { withTestCategory } from "@/lib/feeds/test-feed";
import { getSupabaseServerClient } from "@/lib/supabase/server";

import { queryKeys } from "@/features/calendar/api/query-keys";

export type CategoryRow = {
  id: string;
  slug: string;
  name: string;
  desc: string | null;
};

const fetchCategories = createServerFn({ method: "GET" }).handler(async () => {
  const supabase = getSupabaseServerClient();
  const { data, error } = await supabase
    .from("categories")
    .select("id, slug, name, desc")
    .order("name", { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return import.meta.env.DEV ? withTestCategory(data) : data;
});

export const categoriesQueryOptions = queryOptions({
  queryKey: queryKeys.categories(),
  queryFn: () => fetchCategories(),
});
