import type { Variants } from "framer-motion";

import { easeInOut } from "@/features/calendar/helpers/motion";

/** Over the rings and down onto the back leg (the leg's own angle is in `planner.css`). */
const TURNED = { rotateX: 327, z: "-3.1em" };
/** Just under the page that is moving, so the two never share a plane. */
const UNDER = { rotateX: 0, z: "-0.05em" };
/**
 * The open month while an earlier one comes down on it. The tiny slide is what keeps it there: a page
 * with nothing to animate counts as gone at once, and leaves a blank sheet.
 */
const COVERED = { rotateX: 0, z: ["-0.05em", "-0.06em"] };
const TURN_SECONDS = 1.1;

/**
 * Going forward the open page goes over the top and hangs behind the leg; going back it returns.
 * It slides along the rings (`z`) only while it is up in the air, or it would cut through the stack.
 */
export const PAGE_TURN: Variants = {
  enter: (direction: number) => (direction > 0 ? UNDER : TURNED),
  rest: (direction: number) => ({
    rotateX: 0,
    z: "0em",
    transition: {
      rotateX: { duration: TURN_SECONDS, ease: easeInOut },
      z:
        direction > 0
          ? { duration: 0, delay: TURN_SECONDS }
          : { duration: TURN_SECONDS * 0.3, delay: TURN_SECONDS * 0.35 },
    },
  }),
  exit: (direction: number) => ({
    ...(direction > 0 ? TURNED : COVERED),
    transition: {
      rotateX: { duration: TURN_SECONDS, ease: easeInOut },
      z:
        direction > 0
          ? { duration: TURN_SECONDS * 0.3, delay: TURN_SECONDS * 0.35 }
          : { duration: TURN_SECONDS },
    },
  }),
};

/** Reduced motion: the month simply changes. */
export const PAGE_SWAP: Variants = {
  enter: { rotateX: 0 },
  rest: { rotateX: 0 },
  exit: { opacity: 0, transition: { duration: 0 } },
};
