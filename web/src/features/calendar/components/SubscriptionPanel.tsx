import { useEffect, useMemo, useRef, useState } from "react";
import type { ComponentType, SVGProps } from "react";

import { ArrowUpRight, Bell, Check, ChevronDown, Copy, Lightbulb } from "lucide-react";
import { addDays, format } from "date-fns";
import { tr } from "date-fns/locale";
import { AnimatePresence, motion } from "framer-motion";

import { ALARM_MINUTES } from "@/lib/feeds/alarm";
import type { AlarmMinutes } from "@/lib/feeds/alarm";
import {
  buildAppleSubscribeUrl,
  buildGoogleSubscribeUrl,
  buildOutlookSubscribeUrl,
} from "@/lib/feeds/calendar-app-urls";
import type { CalendarApp } from "@/lib/feeds/calendar-app-urls";
import { resolveSubscribeFeedUrl } from "@/lib/feeds/urls";
import { DEFAULT_SITE_URL } from "@/lib/site-url";
import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Apple } from "@/components/ui/svgs/apple";
import { Google } from "@/components/ui/svgs/google";
import { MicrosoftOutlook } from "@/components/ui/svgs/microsoftOutlook";
import type { CategoryRow } from "@/features/calendar/api/categories";
import { AppleAlarmGuideDialog } from "@/features/calendar/components/AppleAlarmGuideDialog";
import type { CalendarEvent } from "@/features/calendar/components/MonthCalendar";
import {
  SECTION_DESC_CLASS,
  SECTION_EYEBROW_CLASS,
  SECTION_HEADING_CLASS,
  SECTION_SCROLL_CLASS,
  SITE_SECTIONS,
} from "@/features/calendar/data/site-nav";
import { getCategoryColor } from "@/features/calendar/helpers/categories";
import { groupCategoriesForSelect } from "@/features/calendar/helpers/category-groups";
import { eventsInRange } from "@/features/calendar/helpers/event-days";

type SubscriptionPanelProps = {
  categories: CategoryRow[];
  events: CalendarEvent[];
  today: Date;
  selectedSlugs: ReadonlySet<string>;
  onSelectedSlugsChange: (next: Set<string>) => void;
  onEventClick: (event: CalendarEvent) => void;
};

type GroupableCategory = CategoryRow & { key: string };

type SubscribeAppLink = {
  id: CalendarApp;
  label: string;
  hint: string;
  href: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
  opensInBrowser: boolean;
  /** Whether the app is known to keep reminders from a subscribed feed (Google and Outlook reportedly drop them). */
  keepsAlarms: boolean;
};

type AlarmOption = { value: AlarmMinutes | null; label: string };

function alarmLabel(minutes: AlarmMinutes): string {
  return minutes === 60 ? "1 saat" : `${minutes} dk`;
}

const ALARM_OPTIONS: readonly AlarmOption[] = [
  { value: null, label: "Kapalı" },
  ...ALARM_MINUTES.map((minutes) => ({ value: minutes, label: alarmLabel(minutes) })),
];

const DEFAULT_CALENDAR_NAME = "Takvim";
const UPCOMING_LIMIT = 5;
const UPCOMING_WINDOW_DAYS = 45;

const collapseTransition = { duration: 0.2, ease: [0.2, 0, 0, 1] as const };

export function SubscriptionPanel({
  categories,
  events,
  today,
  selectedSlugs,
  onSelectedSlugsChange,
  onEventClick,
}: SubscriptionPanelProps) {
  const allSlugs = useMemo(() => categories.map((category) => category.slug), [categories]);
  const [copied, setCopied] = useState(false);
  const [manualUrlOpen, setManualUrlOpen] = useState(false);
  const [alarm, setAlarm] = useState<AlarmMinutes | null>(null);
  const [alarmGuideOpen, setAlarmGuideOpen] = useState(false);
  const copiedResetRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Sunucu canlı adresi bilir, tarayıcı kendi adresini. İlk render ikisinde de
  // canlı adresle yapılır (hidrasyon uyuşsun), sonra tarayıcı adresine geçilir;
  // böylece localhost ve önizleme ortamlarında bağlantılar o ortama gider.
  const [siteOrigin, setSiteOrigin] = useState(DEFAULT_SITE_URL);

  useEffect(() => {
    setSiteOrigin(window.location.origin);
  }, []);

  useEffect(() => {
    return () => {
      if (copiedResetRef.current) clearTimeout(copiedResetRef.current);
    };
  }, []);

  useEffect(() => {
    setCopied(false);
  }, [selectedSlugs, alarm]);

  const { groups: categoryGroups, ungrouped: ungroupedCategories } = useMemo(
    () =>
      groupCategoriesForSelect(
        categories.map((category): GroupableCategory => ({ ...category, key: category.slug })),
      ),
    [categories],
  );

  const selectedList = useMemo(
    () => allSlugs.filter((slug) => selectedSlugs.has(slug)),
    [allSlugs, selectedSlugs],
  );

  // Reminders go only on timed events (matches); all-day days never get one, so the choice is offered only
  // when the selection has something with a start time.
  const hasTimedEvents = useMemo(
    () =>
      events.some(
        (event) =>
          !event.allDay &&
          event.categories.some((category) => category.slug && selectedSlugs.has(category.slug)),
      ),
    [events, selectedSlugs],
  );

  const effectiveAlarm = hasTimedEvents ? alarm : null;

  const feedUrl = useMemo(
    () => resolveSubscribeFeedUrl(selectedList, allSlugs, siteOrigin, effectiveAlarm),
    [selectedList, allSlugs, siteOrigin, effectiveAlarm],
  );

  const selectedCategories = useMemo(
    () => categories.filter((category) => selectedSlugs.has(category.slug)),
    [categories, selectedSlugs],
  );

  const calendarName =
    (selectedCategories.length === 1 ? selectedCategories[0]?.name : null) ?? DEFAULT_CALENDAR_NAME;

  // Seçime göre canlı önizleme: "abone olursam ne gelecek?" sorusunun cevabı.
  const upcoming = useMemo(
    () =>
      eventsInRange(events, today, addDays(today, UPCOMING_WINDOW_DAYS))
        .filter((event) =>
          event.categories.some((category) => category.slug && selectedSlugs.has(category.slug)),
        )
        .slice(0, UPCOMING_LIMIT),
    [events, today, selectedSlugs],
  );

  const appLinks = useMemo<SubscribeAppLink[]>(() => {
    if (!feedUrl) return [];

    return [
      {
        id: "apple",
        label: "Apple Takvim",
        hint: "iPhone, iPad, Mac",
        href: buildAppleSubscribeUrl(feedUrl),
        Icon: Apple,
        opensInBrowser: false,
        keepsAlarms: true,
      },
      {
        id: "google",
        label: "Google Takvim",
        hint: "Android ve web",
        href: buildGoogleSubscribeUrl(feedUrl),
        Icon: Google,
        opensInBrowser: true,
        keepsAlarms: false,
      },
      {
        id: "outlook",
        label: "Outlook",
        hint: "Windows ve web",
        href: buildOutlookSubscribeUrl(feedUrl, calendarName),
        Icon: MicrosoftOutlook,
        opensInBrowser: true,
        keepsAlarms: false,
      },
    ];
  }, [feedUrl, calendarName]);

  const appleLink = appLinks.find((app) => app.id === "apple");

  const allSelected = selectedList.length === allSlugs.length && allSlugs.length > 0;
  const noneSelected = selectedList.length === 0;

  function setSlugs(slugs: Iterable<string>) {
    onSelectedSlugsChange(new Set(slugs));
    setCopied(false);
  }

  function toggleSlug(slug: string, checked: boolean) {
    const next = new Set(selectedSlugs);
    if (checked) next.add(slug);
    else next.delete(slug);
    setSlugs(next);
  }

  function toggleGroup(slugs: string[]) {
    const everySelected = slugs.every((slug) => selectedSlugs.has(slug));
    const next = new Set(selectedSlugs);
    for (const slug of slugs) {
      if (everySelected) next.delete(slug);
      else next.add(slug);
    }
    setSlugs(next);
  }

  async function copyFeedUrl() {
    if (!feedUrl) return;
    await navigator.clipboard.writeText(feedUrl);
    setCopied(true);
    if (copiedResetRef.current) clearTimeout(copiedResetRef.current);
    copiedResetRef.current = setTimeout(() => setCopied(false), 2000);
  }

  function renderCategoryTile(category: GroupableCategory) {
    const color = getCategoryColor(category.slug);
    const checked = selectedSlugs.has(category.slug);
    const id = `subscribe-${category.slug}`;

    return (
      <Label
        key={category.slug}
        htmlFor={id}
        className={cn(
          "group relative flex cursor-pointer items-start gap-2.5 rounded-xl border p-3 select-none sm:min-h-[76px] sm:gap-3 sm:p-3.5",
          "transition-[background-color,border-color,transform] duration-150 ease-out-strong active:scale-[0.985]",
          checked
            ? "border-white/15 bg-white/[0.06]"
            : "border-border bg-card/60 hover:border-white/12 hover:bg-card",
        )}
      >
        <span
          className={cn(
            "mt-1 size-2.5 shrink-0 rounded-full transition-opacity duration-150",
            color.dot,
            !checked && "opacity-40",
          )}
          aria-hidden
        />
        <span className="min-w-0 flex-1">
          <span
            className={cn(
              "block text-sm font-semibold transition-colors duration-150",
              checked ? "text-foreground" : "text-foreground/70",
            )}
          >
            {category.name}
          </span>
          {category.desc && (
            <span className="mt-0.5 line-clamp-2 hidden text-xs font-normal text-pretty text-muted-foreground sm:block">
              {category.desc}
            </span>
          )}
        </span>
        <Checkbox
          id={id}
          checked={checked}
          onCheckedChange={(value) => toggleSlug(category.slug, value === true)}
          className={cn("mt-0.5 rounded-full", color.checkbox)}
        />
      </Label>
    );
  }

  const groupsToRender = [
    ...categoryGroups.map((group) => ({ label: group.label, categories: group.categories })),
    ...(ungroupedCategories.length > 0
      ? [{ label: "Diğer", categories: ungroupedCategories }]
      : []),
  ];

  return (
    <section
      id={SITE_SECTIONS.abonelik}
      className={cn(SECTION_SCROLL_CLASS, "mx-auto w-full max-w-7xl")}
    >
      <div className="flex flex-col gap-3">
        <p className={SECTION_EYEBROW_CLASS}>Abone ol</p>
        <h2 className={SECTION_HEADING_CLASS}>Takviminizi oluşturun</h2>
        <p className={cn(SECTION_DESC_CLASS, "max-w-2xl")}>
          İlgilendiğiniz takvimleri seçin, uygulamanızı tıklayın. Dosya indirmek yok; abonelik
          kaynakla birlikte kendiliğinden güncellenir.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-10">
        <div
          id={SITE_SECTIONS.kategoriler}
          className={cn(SECTION_SCROLL_CLASS, "flex flex-col gap-8")}
        >
          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="rounded-full"
              onClick={() => setSlugs(allSlugs)}
              disabled={allSelected}
            >
              Hepsini seç
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="rounded-full text-muted-foreground"
              onClick={() => setSlugs([])}
              disabled={noneSelected}
            >
              Temizle
            </Button>
          </div>

          {groupsToRender.map((group) => {
            const slugs = group.categories.map((category) => category.slug);
            const selectedInGroup = slugs.filter((slug) => selectedSlugs.has(slug)).length;
            return (
              <div key={group.label} className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="flex items-baseline gap-2 font-display text-lg font-semibold tracking-tight">
                    {group.label}
                    <span className="text-xs font-normal text-muted-foreground tabular-nums">
                      {selectedInGroup}/{slugs.length}
                    </span>
                  </h3>
                  {slugs.length > 1 && (
                    <button
                      type="button"
                      onClick={() => toggleGroup(slugs)}
                      className="rounded-full px-2.5 py-1 text-xs text-muted-foreground transition-colors duration-150 hover:bg-accent hover:text-foreground"
                    >
                      {selectedInGroup === slugs.length ? "Grubu kaldır" : "Grubu seç"}
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-2 xl:grid-cols-3">
                  {group.categories.map(renderCategoryTile)}
                </div>
              </div>
            );
          })}
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-[0_30px_80px_-40px_rgb(0_0_0/0.9)]">
            <div
              className="pointer-events-none absolute -top-24 -right-16 size-56 rounded-full bg-brand/25 blur-3xl"
              aria-hidden
            />

            <div className="relative p-5 sm:p-6">
              <p className="text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                Takviminiz
              </p>
              <div className="mt-2 flex items-end justify-between gap-3">
                <p className="font-display text-3xl font-bold tracking-tight tabular-nums">
                  {selectedList.length}{" "}
                  <span className="text-lg font-semibold text-muted-foreground">
                    / {allSlugs.length} takvim
                  </span>
                </p>
                <div className="flex -space-x-1 pb-2" aria-hidden>
                  {selectedCategories.slice(0, 8).map((category) => (
                    <span
                      key={category.slug}
                      className={cn(
                        "size-3 rounded-full ring-2 ring-card",
                        getCategoryColor(category.slug).dot,
                      )}
                    />
                  ))}
                </div>
              </div>

              <div className="mt-5 rounded-2xl bg-background/60 p-1.5 shadow-surface">
                <p className="px-2.5 pt-1.5 pb-1 text-[11px] font-semibold tracking-[0.12em] text-muted-foreground uppercase">
                  Yaklaşanlar
                </p>
                {upcoming.length === 0 ? (
                  <p className="px-2.5 pt-1 pb-3 text-sm text-muted-foreground">
                    {noneSelected
                      ? "En az bir takvim seçin."
                      : "Önümüzdeki haftalarda bu takvimlerde etkinlik yok."}
                  </p>
                ) : (
                  <ul className="flex flex-col">
                    <AnimatePresence initial={false} mode="popLayout">
                      {upcoming.map((event) => {
                        const color = getCategoryColor(event.categories[0]?.slug);
                        return (
                          <motion.li
                            key={event.id}
                            layout
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.2 }}
                          >
                            <button
                              type="button"
                              onClick={() => onEventClick(event)}
                              className="flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left transition-colors duration-150 hover:bg-accent/70"
                            >
                              <span className="flex w-10 shrink-0 flex-col items-center rounded-lg bg-card py-1 leading-none shadow-surface">
                                <span className="font-display text-base font-bold tabular-nums">
                                  {format(event.start, "d")}
                                </span>
                                <span className="mt-0.5 text-[10px] text-muted-foreground uppercase">
                                  {format(event.start, "MMM", { locale: tr })}
                                </span>
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="block truncate text-sm font-medium">
                                  {event.title}
                                </span>
                                <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                  <span className={cn("size-1.5 rounded-full", color.dot)} />
                                  <span className="truncate">{event.categories[0]?.name}</span>
                                  {!event.allDay && (
                                    <span className="tabular-nums">
                                      · {format(event.start, "HH:mm")}
                                    </span>
                                  )}
                                </span>
                              </span>
                            </button>
                          </motion.li>
                        );
                      })}
                    </AnimatePresence>
                  </ul>
                )}
              </div>

              {hasTimedEvents && (
                <fieldset className="mt-5">
                  <legend className="flex items-center gap-1.5 text-sm font-semibold">
                    <Bell className="size-3.5 text-brand" aria-hidden />
                    Maç hatırlatması
                  </legend>
                  <p className="mt-1 text-xs text-pretty text-muted-foreground">
                    Maç başlamadan önce telefonunuza bildirim gelsin.
                  </p>
                  <div className="mt-3 grid grid-cols-4 gap-1 rounded-xl bg-background/60 p-1 shadow-surface">
                    {ALARM_OPTIONS.map((option) => {
                      const checked = alarm === option.value;
                      return (
                        <label
                          key={option.label}
                          className={cn(
                            "relative flex h-9 cursor-pointer items-center justify-center rounded-lg text-xs font-medium select-none",
                            "transition-[background-color,color] duration-150 ease-out-strong",
                            "has-focus-visible:ring-1 has-focus-visible:ring-ring",
                            checked
                              ? "bg-card text-foreground shadow-surface"
                              : "text-muted-foreground hover:text-foreground",
                          )}
                        >
                          <input
                            type="radio"
                            name="feed-alarm"
                            className="sr-only"
                            checked={checked}
                            onChange={() => setAlarm(option.value)}
                          />
                          {option.label}
                        </label>
                      );
                    })}
                  </div>
                  <AnimatePresence initial={false}>
                    {alarm != null ? (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={collapseTransition}
                        className="overflow-hidden text-xs text-pretty text-muted-foreground"
                      >
                        <span className="block pt-2.5">
                          Hatırlatma Apple Takvim&apos;de çalışır. Abone olurken Abonelik
                          Ayrıntıları&apos;nda{" "}
                          <span className="text-foreground">&quot;Uyarıları Sil&quot;</span> kapalı
                          olsun. Süreyi değiştirmek için yeniden abone olun.
                        </span>
                      </motion.p>
                    ) : null}
                  </AnimatePresence>
                </fieldset>
              )}

              <div className="mt-5 flex flex-col gap-2">
                {appLinks.length === 0 ? (
                  <p className="rounded-xl border border-dashed border-border px-4 py-5 text-center text-sm text-muted-foreground">
                    Abone olmak için en az bir takvim seçin.
                  </p>
                ) : (
                  appLinks.map((app, index) => (
                    <a
                      key={app.id}
                      href={app.href}
                      target={app.opensInBrowser ? "_blank" : undefined}
                      rel={app.opensInBrowser ? "noreferrer" : undefined}
                      onClick={(clickEvent) => {
                        // Apple'ın abonelik ekranı uyarıları silebilir; site o ekranda görünmediği için adımı önceden anlatıyoruz.
                        if (app.id === "apple" && effectiveAlarm != null) {
                          clickEvent.preventDefault();
                          setAlarmGuideOpen(true);
                        }
                      }}
                      className={cn(
                        "group flex h-14 items-center gap-3 rounded-2xl px-4 transition-[background-color,transform,box-shadow] duration-150 ease-out-strong active:scale-[0.985]",
                        index === 0
                          ? "bg-primary text-primary-foreground hover:bg-primary/90"
                          : "bg-secondary text-secondary-foreground shadow-surface hover:bg-accent",
                      )}
                    >
                      <span
                        className={cn(
                          "grid size-8 place-items-center rounded-lg",
                          index === 0 ? "bg-primary-foreground/[0.07]" : "bg-background/60",
                        )}
                      >
                        <app.Icon
                          className={cn(
                            "size-4",
                            index === 0 && "fill-primary-foreground dark:fill-primary-foreground",
                          )}
                          aria-hidden
                        />
                      </span>
                      <span className="flex min-w-0 flex-1 flex-col leading-tight">
                        <span className="text-sm font-semibold">{app.label} ile abone ol</span>
                        <span
                          className={cn(
                            "text-xs",
                            index === 0 ? "text-primary-foreground/60" : "text-muted-foreground",
                          )}
                        >
                          {app.hint}
                          {effectiveAlarm != null &&
                            !app.keepsAlarms &&
                            " · hatırlatma gelmeyebilir"}
                        </span>
                      </span>
                      <ArrowUpRight
                        className="size-4 opacity-50 transition-transform duration-200 ease-out-strong group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                        aria-hidden
                      />
                    </a>
                  ))
                )}
              </div>

              {feedUrl && (
                <div className="mt-4">
                  <button
                    type="button"
                    className="inline-flex items-center gap-1 rounded-md text-xs text-muted-foreground transition-colors duration-150 ease-out-strong hover:text-foreground focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none"
                    aria-expanded={manualUrlOpen}
                    onClick={() => setManualUrlOpen((open) => !open)}
                  >
                    Bağlantıyı elle ekleyeceğim
                    <ChevronDown
                      className={cn(
                        "size-3.5 transition-transform duration-200 ease-out-strong",
                        manualUrlOpen && "rotate-180",
                      )}
                      strokeWidth={2}
                      aria-hidden
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {manualUrlOpen ? (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={collapseTransition}
                        className="overflow-hidden"
                      >
                        <div className="mt-2 flex items-center gap-1 rounded-xl bg-background/70 p-1 pl-3 shadow-surface">
                          <p className="min-w-0 flex-1 truncate font-mono text-xs text-muted-foreground">
                            {feedUrl}
                          </p>
                          <Button
                            type="button"
                            size="sm"
                            variant="secondary"
                            className="shrink-0 rounded-lg"
                            onClick={() => void copyFeedUrl()}
                          >
                            {copied ? <Check aria-hidden /> : <Copy aria-hidden />}
                            <span aria-live="polite">{copied ? "Kopyalandı" : "Kopyala"}</span>
                          </Button>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              )}
            </div>

            <div className="relative flex gap-3 border-t border-border bg-background/40 px-5 py-4 text-xs text-pretty text-muted-foreground sm:px-6">
              <Lightbulb className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
              <p>
                Hepsini birden eklerseniz tek takvim ve tek renk olur. Her takvim kendi renginde
                görünsün istiyorsanız tek tek abone olun.
              </p>
            </div>
          </div>
        </aside>
      </div>
      {appleLink && effectiveAlarm != null && (
        <AppleAlarmGuideDialog
          open={alarmGuideOpen}
          onOpenChange={setAlarmGuideOpen}
          subscribeHref={appleLink.href}
          alarmLabel={alarmLabel(effectiveAlarm)}
        />
      )}
    </section>
  );
}
