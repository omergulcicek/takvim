import { useCallback, useEffect, useState } from "react";
import type { CSSProperties } from "react";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { addMonths, format, startOfMonth } from "date-fns";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import { PlannerPage } from "@/features/calendar/components/PlannerPage";
import { PAGE_SWAP, PAGE_TURN } from "@/features/calendar/helpers/page-turn";
import type { CalendarEvent } from "@/features/calendar/types/calendar-event.types";

const RINGS = Array.from({ length: 11 }, (_, index) => index);
/** The months still to come, as sheets under the open one. */
const SHEETS = [4, 3, 2, 1] as const;
const MONTHS_AHEAD = 24;
const MONTHS_BACK = 12;
/** Until the front cover is open and the first stickers are down (see `planner.css`). */
const INTRO_MS = 2600;
/** Until a page that came back is down and its stickers are on it. */
const RETURN_MS = 2600;
/** Fields that use the arrow keys themselves, and anything inside an open dialog. */
const OWNS_ARROWS = "input[type=radio], input[type=text], textarea, select, [role=dialog]";

type PlannerProps = {
  today: Date;
  events: CalendarEvent[];
  selectedSlugs: ReadonlySet<string>;
  selectedDay: Date | null;
  onSelectDay: (day: Date | null) => void;
};

/** The ring-bound planner. It shows the selected calendars the way they will fill the visitor's own. */
export function Planner({ today, events, selectedSlugs, selectedDay, onSelectDay }: PlannerProps) {
  const reducedMotion = useReducedMotion();
  const [intro, setIntro] = useState(true);
  const [{ offset, direction }, setPage] = useState({ offset: 0, direction: 1 });
  const [settledOffset, setSettledOffset] = useState(0);
  const month = addMonths(startOfMonth(today), offset);

  const turn = useCallback(
    (step: 1 | -1) => {
      setPage((page) => {
        const next = page.offset + step;
        if (next < -MONTHS_BACK || next > MONTHS_AHEAD) return page;
        return { offset: next, direction: step };
      });
      onSelectDay(null);
    },
    [onSelectDay],
  );

  useEffect(() => {
    const timer = setTimeout(() => setIntro(false), INTRO_MS);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setSettledOffset(offset), RETURN_MS);
    return () => clearTimeout(timer);
  }, [offset]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      if (event.defaultPrevented || event.repeat) return;
      if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      if (event.target instanceof Element && event.target.closest(OWNS_ARROWS)) return;
      turn(event.key === "ArrowRight" ? 1 : -1);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [turn]);

  function goToToday() {
    if (offset === 0) return;
    setPage((page) => ({ offset: 0, direction: page.offset > 0 ? -1 : 1 }));
    onSelectDay(null);
  }

  return (
    <div className="planner">
      <div className="planner-body" data-intro={intro || undefined}>
        <div className="planner-scene">
          <span className="planner-shadow" aria-hidden />
          <span className="planner-leg" aria-hidden />
          <span className="planner-turned" data-shown={offset > 0 || undefined} aria-hidden />
          <span className="planner-cover" aria-hidden />
          {SHEETS.map((sheet) => (
            <span
              key={sheet}
              className="planner-sheet"
              style={{ "--sheet": sheet } as CSSProperties}
              aria-hidden
            />
          ))}

          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={format(month, "yyyy-MM")}
              className="planner-leaf"
              data-returning={(direction < 0 && settledOffset !== offset) || undefined}
              custom={direction}
              variants={reducedMotion ? PAGE_SWAP : PAGE_TURN}
              initial="enter"
              animate="rest"
              exit="exit"
            >
              <PlannerPage
                month={month}
                today={today}
                events={events}
                selectedSlugs={selectedSlugs}
                selectedDay={selectedDay}
                onSelectDay={onSelectDay}
              />
              <span className="planner-back" aria-hidden />
            </motion.div>
          </AnimatePresence>

          {intro ? (
            <div className="planner-front" aria-hidden>
              <span className="planner-front-face">{format(today, "yyyy")}</span>
              <span className="planner-front-back" />
            </div>
          ) : null}

          <div className="planner-rings" aria-hidden>
            {RINGS.map((ring) => (
              <span key={ring} className="planner-ring" />
            ))}
          </div>
        </div>

        {/* A scene of its own on top, or every turning page would pass in front of the buttons. */}
        <div className="planner-scene planner-controls">
          <div className="planner-nav">
            <button type="button" aria-disabled={offset === 0} onClick={goToToday}>
              Bugün
            </button>
            <button
              type="button"
              aria-label="Önceki ay"
              aria-keyshortcuts="ArrowLeft"
              disabled={offset <= -MONTHS_BACK}
              onClick={() => turn(-1)}
            >
              <ChevronLeft aria-hidden />
            </button>
            <button
              type="button"
              aria-label="Sonraki ay"
              aria-keyshortcuts="ArrowRight"
              disabled={offset >= MONTHS_AHEAD}
              onClick={() => turn(1)}
            >
              <ChevronRight aria-hidden />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
