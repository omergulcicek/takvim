import { cn } from "@/lib/utils";

import type { CategoryRow } from "@/features/calendar/api/categories";
import { Sticker } from "@/features/calendar/components/Sticker";
import { CATEGORY_GROUPS } from "@/features/calendar/constants/category-groups.constants";
import { getCategorySticker } from "@/features/calendar/helpers/stickers";

type CategoryPickerProps = {
  categories: CategoryRow[];
  selectedSlugs: ReadonlySet<string>;
  onChange: (next: Set<string>) => void;
};

function groupCategories(categories: CategoryRow[]) {
  const known = new Set(CATEGORY_GROUPS.flatMap((group) => group.slugs));
  return [
    ...CATEGORY_GROUPS.map(({ label, slugs }) => ({
      label,
      categories: slugs.flatMap((slug) => categories.filter((category) => category.slug === slug)),
    })),
    { label: "Diğer", categories: categories.filter((category) => !known.has(category.slug)) },
  ].filter((group) => group.categories.length > 0);
}

/** The calendars as chips. Each one carries the sticker it puts on the planner. */
export function CategoryPicker({ categories, selectedSlugs, onChange }: CategoryPickerProps) {
  function toggle(slugs: string[], checked: boolean) {
    const next = new Set(selectedSlugs);
    for (const slug of slugs) {
      if (checked) next.add(slug);
      else next.delete(slug);
    }
    onChange(next);
  }

  return (
    <div className="flex flex-col gap-6">
      {groupCategories(categories).map((group) => {
        const slugs = group.categories.map((category) => category.slug);
        const allSelected = slugs.every((slug) => selectedSlugs.has(slug));

        return (
          <fieldset key={group.label} className="min-w-0">
            <legend className="sr-only">{group.label}</legend>
            <div className="mb-2.5 flex items-center justify-between text-sm">
              <span aria-hidden className="font-medium">
                {group.label}
              </span>
              <button
                type="button"
                aria-label={`${group.label}: ${allSelected ? "tümünü kaldır" : "tümünü seç"}`}
                onClick={() => toggle(slugs, !allSelected)}
                className="rounded-sm text-muted-foreground transition-colors duration-150 outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
              >
                {allSelected ? "Tümünü kaldır" : "Tümünü seç"}
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {group.categories.map((category) => (
                <CategoryChip
                  key={category.slug}
                  category={category}
                  checked={selectedSlugs.has(category.slug)}
                  onChange={(checked) => toggle([category.slug], checked)}
                />
              ))}
            </div>
          </fieldset>
        );
      })}
    </div>
  );
}

type CategoryChipProps = {
  category: CategoryRow;
  checked: boolean;
  onChange: (checked: boolean) => void;
};

function CategoryChip({ category, checked, onChange }: CategoryChipProps) {
  return (
    <label
      title={category.desc ?? undefined}
      className={cn(
        "group flex h-8 cursor-pointer items-center gap-1.5 rounded-full pr-3 pl-1.5 text-[0.8125rem] select-none",
        "transition-[background-color,color,scale] duration-150 ease-out-strong active:scale-[0.97]",
        "has-focus-visible:ring-2 has-focus-visible:ring-ring",
        checked
          ? "bg-secondary text-foreground"
          : "bg-muted/40 text-muted-foreground hover:bg-muted hover:text-foreground",
      )}
    >
      <input
        type="checkbox"
        name="takvim"
        value={category.slug}
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="sr-only"
      />
      <Sticker
        name={getCategorySticker(category.slug)}
        className={cn(
          "size-5 transition-[opacity,filter,rotate] duration-200 ease-out-strong",
          checked ? "-rotate-6" : "opacity-50 grayscale group-hover:opacity-80",
        )}
      />
      {category.name}
    </label>
  );
}
