import { useEffect, useMemo, useRef, useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";

import { ChevronLeft, RotateCcw } from "lucide-react";
import { addDays, differenceInCalendarDays, endOfYear, format, getDayOfYear } from "date-fns";
import { tr } from "date-fns/locale";
import {
  animate,
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import type { MotionValue, PanInfo, Variants } from "framer-motion";

import { gregorianToHijriParts } from "@/lib/hijri/hijri-calendar";
import { hijriMonthName } from "@/lib/hijri/hijri-date";
import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import type { CalendarEvent } from "@/features/calendar/components/MonthCalendar";
import { getCategoryColor } from "@/features/calendar/helpers/categories";
import { eventsOnDay } from "@/features/calendar/helpers/event-days";

const MAX_ROWS = 3;
const MAX_OFFSET = 60;
const TEAR_DISTANCE = 90;
// Halkaların altında kalan, koparılmış yaprak artıklarının yüksekliği.
const STUB_HEIGHT = 30;

type TearOffCalendarProps = {
  events: CalendarEvent[];
  today: Date;
  onEventClick?: (event: CalendarEvent) => void;
};

function relativeLabel(offset: number, day: Date): string {
  if (offset === 0) return "Bugün";
  if (offset === 1) return "Yarın";
  if (offset === -1) return "Dün";
  return format(day, "d MMMM", { locale: tr });
}

/**
 * Yırtık kenar için tarihten türetilen sabit "rastgele" dişler. `Math.random`
 * kullanılmaz: sayfa sunucuda da render edildiği için iki taraf aynı kenarı
 * çizmeli.
 */
function tornEdgePolygon(seed: number, teeth = 26, depth = 7): string {
  let state = seed % 2147483647 || 1;
  const next = () => {
    state = (state * 48271) % 2147483647;
    return state / 2147483647;
  };
  const points = ["0% 100%", "0% " + depth + "px"];
  for (let i = 0; i <= teeth; i += 1) {
    const x = (i / teeth) * 100;
    const y = next() * depth;
    points.push(`${x.toFixed(2)}% ${y.toFixed(2)}px`);
  }
  points.push("100% 100%");
  return `polygon(${points.join(", ")})`;
}

const FLAT_TOP_EDGE = tornEdgePolygon(1, 26, 0);

/** Halkaların altında kalan artığın alt kenarı: yırtık, aşağı bakan dişler. */
function tornBottomPolygon(seed: number, teeth = 30, depth = 6): string {
  let state = seed % 2147483647 || 1;
  const next = () => {
    state = (state * 48271) % 2147483647;
    return state / 2147483647;
  };
  const points = ["0% 0%", "100% 0%"];
  for (let i = teeth; i >= 0; i -= 1) {
    const x = (i / teeth) * 100;
    points.push(`${x.toFixed(2)}% calc(100% - ${(next() * depth).toFixed(2)}px)`);
  }
  return `polygon(${points.join(", ")})`;
}

// İleri: yaprak sol halkadan kurtulup sağdan yırtılarak düşer. Geri: yukarıdan
// yerine oturur.
const sheetVariants: Variants = {
  enter: (direction: number) =>
    direction < 0
      ? { opacity: 0, y: -40, rotate: -3, clipPath: FLAT_TOP_EDGE }
      : { opacity: 1, y: 0, rotate: 0, clipPath: FLAT_TOP_EDGE },
  center: {
    opacity: 1,
    x: 0,
    y: 0,
    rotate: 0,
    rotateX: 0,
    scale: 1,
    transition: { type: "spring", duration: 0.55, bounce: 0.2 },
  },
  exit: ({ direction, tornEdge }: { direction: number; tornEdge: string }) =>
    direction > 0
      ? {
          clipPath: tornEdge,
          x: [0, -12, -80],
          y: [null, 46, 560],
          rotate: [null, -9, -28],
          rotateX: [0, 16, -10],
          opacity: [1, 1, 0],
          transition: {
            duration: 0.75,
            times: [0, 0.25, 1],
            ease: [0.5, 0, 0.9, 0.4],
            clipPath: { duration: 0 },
          },
        }
      : { opacity: 0, transition: { duration: 0.12, delay: 0.35 } },
};

function TearOffPage({
  day,
  label,
  events,
  interactive,
  onEventClick,
}: {
  day: Date;
  label: string;
  events: CalendarEvent[];
  interactive: boolean;
  onEventClick?: (event: CalendarEvent) => void;
}) {
  const hijri = gregorianToHijriParts(day.getFullYear(), day.getMonth() + 1, day.getDate());
  const dayOfYear = getDayOfYear(day);
  const daysLeft = differenceInCalendarDays(endOfYear(day), day);
  // Duvar takvimlerindeki gibi Pazar kırmızı basılır.
  const isSunday = day.getDay() === 0;
  const visible = events.slice(0, MAX_ROWS);
  const hiddenCount = events.length - visible.length;

  return (
    <div className="paper-texture relative flex h-full flex-col overflow-hidden rounded-b-[14px] text-paper-ink">
      {/* Koparma çizgisi: yaprak halkalara bu delikli hattan bağlı */}
      <div className="relative h-2 bg-brand" aria-hidden>
        <div className="absolute inset-x-3 top-1 border-t-2 border-dotted border-black/25" />
      </div>
      <div className="flex items-baseline justify-between bg-brand px-6 pt-1 pb-3 text-brand-foreground">
        <span className="font-display text-[15px] font-bold tracking-[0.22em] uppercase">
          {format(day, "LLLL", { locale: tr })}
        </span>
        <span className="text-[13px] font-medium tracking-wider tabular-nums opacity-80">
          {format(day, "yyyy")}
        </span>
      </div>

      {/* Gün: boş alan rakamın etrafında dengelenir, altta birikmez */}
      <div className="flex flex-1 flex-col items-center justify-center px-6">
        <span
          className={cn(
            "text-[11px] font-semibold tracking-[0.32em] uppercase",
            isSunday ? "text-brand-strong" : "text-paper-muted",
          )}
        >
          {format(day, "EEEE", { locale: tr })}
        </span>
        <span
          className={cn(
            "mt-1 font-display text-[112px] leading-[0.82] font-extrabold tracking-[-0.075em] tabular-nums [text-shadow:0_1px_0_rgb(255_255_255/0.7),0_-1px_0_rgb(0_0_0/0.05)] sm:text-[164px]",
            isSunday ? "text-brand-strong" : "text-paper-ink",
          )}
        >
          {format(day, "d")}
        </span>
        <span className="mt-3 flex w-full items-center gap-3 text-xs text-paper-muted tabular-nums sm:mt-4">
          <span className="h-px flex-1 bg-paper-ink/12" aria-hidden />
          {hijri.hd} {hijriMonthName(hijri.hm)} {hijri.hy}
          <span className="h-px flex-1 bg-paper-ink/12" aria-hidden />
        </span>
        <span className="mt-1.5 text-[10px] font-medium tracking-[0.14em] text-paper-muted/80 uppercase tabular-nums">
          {dayOfYear}. gün · {daysLeft} gün kaldı
        </span>
      </div>

      <div className="border-t border-paper-ink/10 bg-paper-ink/[0.025] px-6 pt-3.5 pb-4">
        <div className="flex items-baseline justify-between text-[10px] font-semibold tracking-[0.16em] text-paper-muted uppercase">
          <span>{label}</span>
          <span className="tabular-nums">
            {events.length === 0 ? "Etkinlik yok" : `${events.length} etkinlik`}
          </span>
        </div>
        {visible.length === 0 ? (
          <p className="mt-2 text-sm text-paper-muted">Sakin bir gün.</p>
        ) : (
          <ul className="mt-1.5 flex flex-col">
            {visible.map((event) => {
              const color = getCategoryColor(event.categories[0]?.slug);
              return (
                <li key={event.id}>
                  <button
                    type="button"
                    tabIndex={interactive ? 0 : -1}
                    onClick={() => onEventClick?.(event)}
                    onPointerDownCapture={(pointerEvent) => pointerEvent.stopPropagation()}
                    className="-mx-2 flex w-[calc(100%+1rem)] items-center gap-3 rounded-md px-2 py-[7px] text-left text-[13.5px] transition-colors duration-150 ease-out-strong hover:bg-paper-ink/[0.05]"
                  >
                    <span
                      className={cn("h-3.5 w-[3px] shrink-0 rounded-full", color.dot)}
                      aria-hidden
                    />
                    <span className="min-w-0 flex-1 truncate font-medium">{event.title}</span>
                    {!event.allDay && (
                      <span className="shrink-0 text-xs text-paper-muted tabular-nums">
                        {format(event.start, "HH:mm")}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
        {hiddenCount > 0 && (
          <p className="mt-1 text-xs text-paper-muted">+{hiddenCount} etkinlik daha</p>
        )}
      </div>
    </div>
  );
}

function Rings() {
  // Halkalar destenin artığından geçer: önce delik, sonra halka, delik halkanın
  // ucunu örter; böylece halka kâğıda giriyormuş gibi görünür.
  return (
    <div
      className="pointer-events-none absolute inset-x-0 -top-5 z-[2002] flex justify-center gap-20 sm:gap-28"
      aria-hidden
    >
      {[0, 1].map((ring) => (
        <span key={ring} className="relative h-12 w-4">
          <span className="absolute inset-x-0 top-0 h-[38px] rounded-full bg-[linear-gradient(90deg,#8d8270,#f6efe2_35%,#cfc4ae_60%,#6f6556)] shadow-[0_6px_10px_rgb(0_0_0/0.5)]" />
          <span className="absolute top-[30px] left-1/2 h-3 w-5 -translate-x-1/2 rounded-full bg-[#2a0f0b] shadow-[inset_0_2px_3px_rgb(0_0_0/0.8)]" />
          <span className="absolute inset-x-0 top-[30px] h-[7px] rounded-b-full bg-[linear-gradient(90deg,#8d8270,#f6efe2_35%,#cfc4ae_60%,#6f6556)] [clip-path:inset(0_0_50%_0)]" />
        </span>
      ))}
    </div>
  );
}

/**
 * Tek bir yaprak. Her yaprağın kendi `y` değeri vardır: değer paylaşılsaydı
 * düşen yaprağın konumu yerine gelen yeni yaprağa da geçerdi.
 */
function Sheet({
  custom,
  reducedMotion,
  canDrag,
  nudge,
  zIndex,
  dragProgress,
  onTear,
  children,
}: {
  custom: { direction: number; tornEdge: string };
  reducedMotion: boolean;
  canDrag: boolean;
  nudge: boolean;
  zIndex: number;
  dragProgress: MotionValue<number>;
  onTear: () => void;
  children: ReactNode;
}) {
  const y = useMotionValue(0);
  const rotate = useTransform(y, [0, 160], [0, -5]);

  // İlk ziyarette bir kez hafifçe çekilip bırakılır: koparılabildiğini öğretir.
  useEffect(() => {
    if (!nudge || reducedMotion) return;
    const controls = animate(y, [0, 18, 0], { duration: 0.9, ease: [0.4, 0, 0.2, 1] });
    return () => controls.stop();
  }, [nudge, reducedMotion, y]);

  function handleDrag(_: unknown, info: PanInfo) {
    dragProgress.set(Math.max(0, info.offset.y));
  }

  function handleDragEnd(_: unknown, info: PanInfo) {
    void animate(dragProgress, 0, { duration: 0.3 });
    if (info.offset.y > TEAR_DISTANCE || info.velocity.y > 700) onTear();
  }

  return (
    <motion.div
      custom={custom}
      variants={reducedMotion ? undefined : sheetVariants}
      initial="enter"
      animate="center"
      exit="exit"
      drag={canDrag && !reducedMotion ? "y" : false}
      dragConstraints={{ top: 0, bottom: 0 }}
      dragElastic={{ top: 0.04, bottom: 0.55 }}
      onDrag={handleDrag}
      onDragEnd={handleDragEnd}
      style={{ y, rotate, top: STUB_HEIGHT, zIndex, transformOrigin: "30% 0%" }}
      className={cn(
        "absolute inset-x-0 bottom-0 drop-shadow-[0_24px_30px_rgb(0_0_0/0.45)]",
        canDrag && "cursor-grab active:cursor-grabbing",
      )}
    >
      {children}
      {/* Fareyle üzerine gelince sağ alt köşe kalkar: "koparılabilir" ipucu */}
      <span
        className="pointer-events-none absolute right-0 bottom-0 size-12 origin-bottom-right scale-0 bg-background transition-transform duration-300 ease-out-strong [clip-path:polygon(100%_0,100%_100%,0_100%)] group-hover/calendar:scale-100"
        aria-hidden
      />
      <span
        className="pointer-events-none absolute right-0 bottom-0 size-12 origin-bottom-right scale-0 rounded-tl-[10px] bg-[linear-gradient(135deg,#efe6d4,#cbbfa6)] shadow-[-4px_-4px_10px_rgb(0_0_0/0.25)] transition-transform duration-300 ease-out-strong [clip-path:polygon(0_0,100%_0,0_100%)] group-hover/calendar:scale-100"
        aria-hidden
      />
    </motion.div>
  );
}

/**
 * Saatli maarif takvimi: veritabanındaki gerçek etkinliklerle her gün için bir
 * yaprak. Çekince altındaki yarının yaprağı görünür; koparınca halkaların
 * altında yırtık bir şerit kalır.
 */
export function TearOffCalendar({ events, today, onEventClick }: TearOffCalendarProps) {
  const [offset, setOffset] = useState(0);
  const [direction, setDirection] = useState(1);
  const [tearCount, setTearCount] = useState(0);
  const [canDrag, setCanDrag] = useState(false);
  const interactedRef = useRef(false);
  const prefersReducedMotion = useReducedMotion();

  const day = useMemo(() => addDays(today, offset), [today, offset]);
  const nextDay = useMemo(() => addDays(day, 1), [day]);
  const dayEvents = useMemo(() => eventsOnDay(events, day), [events, day]);
  const nextDayEvents = useMemo(() => eventsOnDay(events, nextDay), [events, nextDay]);
  const tornEdge = useMemo(() => tornEdgePolygon(day.getTime() / 86_400_000), [day]);

  // Üstteki yaprak ne kadar çekildi: alttaki yarının yaprağının gölgesini sürer.
  const dragProgress = useMotionValue(0);
  const underShadow = useTransform(dragProgress, [0, 160], [0, 0.35]);
  const [nudge, setNudge] = useState(false);

  // Dokunmatik ekranda dikey sürükleme sayfa kaydırmasını yutuyordu; orada
  // koparma düğmeyle yapılır, sürükleme yalnızca fare/kalemde açılır.
  useEffect(() => {
    setCanDrag(window.matchMedia("(pointer: fine)").matches);
  }, []);

  // İlk ziyarette bir kez hafifçe çekilip bırakılır: koparılabildiğini öğretir.
  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = setTimeout(() => {
      if (!interactedRef.current) setNudge(true);
    }, 1800);
    return () => clearTimeout(timer);
  }, [prefersReducedMotion]);

  function go(nextOffset: number) {
    interactedRef.current = true;
    const clamped = Math.max(-MAX_OFFSET, Math.min(MAX_OFFSET, nextOffset));
    if (clamped === offset) return;
    const forward = clamped > offset;
    setDirection(forward ? 1 : -1);
    if (forward) setTearCount((count) => count + (clamped - offset));
    setOffset(clamped);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      go(offset + 1);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      go(offset - 1);
    }
  }

  const stubLayers = Math.min(3, 1 + Math.floor(tearCount / 2));

  return (
    <div className="flex flex-col items-center">
      <div
        role="group"
        aria-roledescription="takvim yaprağı"
        aria-label={`${format(day, "d MMMM yyyy EEEE", { locale: tr })}, ${dayEvents.length} etkinlik`}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onPointerDown={() => (interactedRef.current = true)}
        className="group/calendar relative isolate h-[430px] w-[min(100%,300px)] rounded-[14px] outline-none [perspective:1200px] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background sm:h-[520px] sm:w-[364px]"
      >
        {/* Destenin kalınlığı: hafif kaymış alt yapraklar */}
        <div
          className="absolute inset-x-0 -bottom-4 h-10 rounded-full bg-black/60 blur-2xl"
          aria-hidden
        />
        {[
          "translate-y-[9px] rotate-[0.8deg] bg-[#c9bea8]",
          "translate-y-[6px] -rotate-[0.6deg] bg-[#d6ccb8]",
          "translate-y-[3px] rotate-[0.4deg] bg-[#e1d8c6]",
        ].map((layer) => (
          <div
            key={layer}
            className={cn(
              "absolute inset-x-1 bottom-0 rounded-b-[14px] border-b border-black/10",
              layer,
            )}
            style={{ top: STUB_HEIGHT }}
            aria-hidden
          />
        ))}

        {/* Altta yarının yaprağı: çekerken görünür */}
        {!prefersReducedMotion && (
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 brightness-[0.97]"
            style={{ top: STUB_HEIGHT }}
            aria-hidden
            inert
          >
            <TearOffPage
              day={nextDay}
              label={relativeLabel(offset + 1, nextDay)}
              events={nextDayEvents}
              interactive={false}
            />
            <motion.div
              className="absolute inset-0 rounded-b-[14px] bg-black"
              style={{ opacity: underShadow }}
            />
          </div>
        )}

        <AnimatePresence initial={false} custom={{ direction, tornEdge }}>
          <Sheet
            key={day.toISOString()}
            custom={{ direction, tornEdge }}
            reducedMotion={prefersReducedMotion === true}
            canDrag={canDrag}
            nudge={nudge && offset === 0}
            zIndex={1000 - offset}
            dragProgress={dragProgress}
            onTear={() => go(offset + 1)}
          >
            <TearOffPage
              day={day}
              label={relativeLabel(offset, day)}
              events={dayEvents}
              interactive
              onEventClick={onEventClick}
            />
          </Sheet>
        </AnimatePresence>

        {/* Halkaların altında kalan koparılmış yaprak artıkları */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 z-[2001]"
          style={{ height: STUB_HEIGHT + 8 }}
          aria-hidden
        >
          {Array.from({ length: stubLayers }, (_, layer) => (
            <div
              key={layer}
              className="absolute inset-x-0 top-0 rounded-t-[14px] bg-brand-strong"
              style={{
                height: STUB_HEIGHT + 6 - layer * 2,
                clipPath: tornBottomPolygon(97 + layer * 31),
                filter: `brightness(${1 - layer * 0.08})`,
                transform: `translateX(${layer % 2 === 0 ? 0 : 1}px)`,
              }}
            />
          ))}
          <div className="absolute inset-x-0 top-0 h-3 rounded-t-[14px] bg-gradient-to-b from-white/15 to-transparent" />
        </div>

        <Rings />

        <p className="sr-only" aria-live="polite">
          {format(day, "d MMMM EEEE", { locale: tr })}, {dayEvents.length} etkinlik
        </p>
      </div>

      <div className="mt-7 flex items-center gap-2 sm:mt-10">
        <Button
          variant="ghost"
          size="icon"
          static
          className="rounded-full text-muted-foreground"
          aria-label="Önceki gün"
          onClick={() => go(offset - 1)}
          disabled={offset <= -MAX_OFFSET}
        >
          <ChevronLeft />
        </Button>
        <Button
          variant="secondary"
          className="h-10 rounded-full px-5 shadow-surface"
          onClick={() => go(offset + 1)}
          disabled={offset >= MAX_OFFSET}
        >
          Yaprağı kopar
          <span className="text-muted-foreground" aria-hidden>
            ↓
          </span>
        </Button>
        <Button
          variant="ghost"
          size="icon"
          static
          className="rounded-full text-muted-foreground"
          aria-label="Bugüne dön"
          onClick={() => go(0)}
          disabled={offset === 0}
        >
          <RotateCcw />
        </Button>
      </div>
      <p className="mt-2 hidden text-xs text-muted-foreground/70 [@media(pointer:fine)]:block">
        Yaprağı aşağı çekerek de koparabilirsiniz
      </p>
    </div>
  );
}
