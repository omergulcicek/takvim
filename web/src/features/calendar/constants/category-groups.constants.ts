type CategoryGroup = { label: string; slugs: readonly string[] };

/** The picker's groups, in reading order. A category missing here lands in "Diğer". */
export const CATEGORY_GROUPS: readonly CategoryGroup[] = [
  {
    label: "Özel günler",
    slugs: [
      "dini-gunler",
      "milli-ve-kulturel-gunler",
      "tarihi-olaylar",
      "turk-edebiyati",
      "islam-tarihi",
      "onemli-sahsiyetler",
    ],
  },
  {
    label: "Futbol",
    slugs: [
      "besiktas",
      "fenerbahce",
      "galatasaray",
      "trabzonspor",
      "milli-takimlar",
      "sampiyonlar-ligi",
      "premier-lig",
      "la-liga",
      "serie-a",
    ],
  },
];

/** Which event gives a day its sticker when several fall on it: the rarer categories lead. */
export const STICKER_PRIORITY: readonly string[] = [
  "dini-gunler",
  "milli-ve-kulturel-gunler",
  "milli-takimlar",
  "besiktas",
  "fenerbahce",
  "galatasaray",
  "trabzonspor",
  "tarihi-olaylar",
  "islam-tarihi",
  "turk-edebiyati",
  "sampiyonlar-ligi",
  "la-liga",
  "serie-a",
  "premier-lig",
  "onemli-sahsiyetler",
];

/** Ticked on the first visit: enough to fill the planner without choosing a football club for anyone. */
export const DEFAULT_CATEGORY_SLUGS: readonly string[] = [
  "dini-gunler",
  "milli-ve-kulturel-gunler",
  "tarihi-olaylar",
  "turk-edebiyati",
];
