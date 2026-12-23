import { cn } from "@/lib/utils";

import { getStickerDesign } from "@/features/calendar/constants/stickers.constants";
import type { StickerName } from "@/features/calendar/constants/stickers.constants";

export function Sticker({ name, className }: { name: StickerName; className?: string }) {
  const { background, drawing } = getStickerDesign(name);

  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={cn("sticker", className)}
      style={{ background }}
    >
      {drawing}
    </svg>
  );
}
