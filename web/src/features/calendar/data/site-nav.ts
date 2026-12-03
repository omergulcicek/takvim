export const SECTION_SCROLL_CLASS = "scroll-mt-24";
export const SECTION_SCROLL_OFFSET = 96;
export const SECTION_HEADING_CLASS =
  "font-display text-3xl font-bold tracking-[-0.03em] text-balance sm:text-4xl md:text-5xl";
export const SECTION_DESC_CLASS = "text-base text-pretty text-muted-foreground sm:text-lg";
export const SECTION_EYEBROW_CLASS = "text-xs font-semibold tracking-[0.18em] text-brand uppercase";
export const SECTION_NARROW_CLASS = "mx-auto w-full max-w-4xl";

export const SITE_SECTIONS = {
  takvim: "takvim",
  abonelik: "abonelik",
  onizleme: "onizleme",
  nasilEkle: "nasil-eklerim",
  kategoriler: "kategoriler",
  sss: "sss",
} as const;

export type SiteSectionId = (typeof SITE_SECTIONS)[keyof typeof SITE_SECTIONS];

export type NavTarget = "top" | SiteSectionId;

export const HEADER_NAV = [
  { label: "Abone ol", target: SITE_SECTIONS.abonelik },
  { label: "Önizleme", target: SITE_SECTIONS.onizleme },
  { label: "Nasıl eklerim?", target: SITE_SECTIONS.nasilEkle },
  { label: "SSS", target: SITE_SECTIONS.sss },
] as const;

export function navTargetHref(target: NavTarget): string {
  return target === "top" ? "#" : `#${target}`;
}

function isSiteSectionId(value: string): value is SiteSectionId {
  return (Object.values(SITE_SECTIONS) as string[]).includes(value);
}

export function hashToNavTarget(hash: string): NavTarget {
  const id = hash.replace(/^#/, "");
  if (!id) return "top";
  return isSiteSectionId(id) ? id : "top";
}

function pathWithoutHash() {
  return `${window.location.pathname}${window.location.search}`;
}

export function scrollToNavTarget(target: NavTarget, options?: { updateHistory?: boolean }) {
  const updateHistory = options?.updateHistory ?? true;

  if (target === "top") {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    if (updateHistory) {
      history.pushState(null, "", pathWithoutHash());
    }
    return;
  }

  const element = document.getElementById(target);
  if (!element) return;

  const offset = SECTION_SCROLL_OFFSET;
  const top = element.getBoundingClientRect().top + window.scrollY - offset;

  window.scrollTo({ top, behavior: "smooth" });

  if (updateHistory) {
    history.pushState(null, "", `#${target}`);
  }
}
