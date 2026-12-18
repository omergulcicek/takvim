import type { ReactNode } from "react";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import type { Transition } from "framer-motion";

import { cn } from "@/lib/utils";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type AppleAlarmGuideDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** webcal:// link that opens Apple Calendar's subscribe sheet. */
  subscribeHref: string;
  alarmLabel: string;
};

/**
 * Shown before the Apple Calendar subscribe link when a reminder is chosen. Apple's subscribe sheet can strip a
 * feed's alerts ("Uyarıları Sil" under "Abonelik Ayrıntıları"), and once the link opens Calendar the site is out of
 * view, so the step has to be explained before the user leaves. The two panels are simplified sketches of the iOS
 * screens, not screenshots, so they follow the site's theme and stay sharp.
 */
export function AppleAlarmGuideDialog({
  open,
  onOpenChange,
  subscribeHref,
  alarmLabel,
}: AppleAlarmGuideDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md overflow-y-auto p-5 sm:p-6">
        <DialogHeader className="pr-6 text-left">
          <DialogTitle>Hatırlatma için tek bir ayar</DialogTitle>
          <DialogDescription>
            Apple Takvim açılınca, sağ üstteki onaya basmadan önce bu iki adımı yapın. Yoksa{" "}
            {alarmLabel} hatırlatması silinir.
          </DialogDescription>
        </DialogHeader>

        <ol className="grid gap-3 sm:grid-cols-2">
          <GuideStep
            number={1}
            caption={
              <>
                En alttaki <Strong>Abonelik Ayrıntıları</Strong>&apos;na dokunun.
              </>
            }
          >
            <PhoneHeader title="Takvim Aboneliği Ekle" />
            <PhoneRow muted label="Hesap" trailing="iCloud" chevron />
            <PhoneRow muted label="Etkinlik Uyarıları" toggle="on" />
            <PhoneRow highlighted label="Abonelik Ayrıntıları" chevron />
          </GuideStep>

          <GuideStep
            number={2}
            caption={
              <>
                <Strong>Uyarıları Sil</Strong> anahtarını kapatın.
              </>
            }
          >
            <PhoneHeader title="Abonelik Ayrıntıları" back />
            <p className="px-1 pt-1 text-[0.625rem] font-medium text-muted-foreground">
              Ekstra Öğeleri Sil
            </p>
            <PhoneRow highlighted label="Uyarıları Sil" toggle="turn-off" />
            <PhoneRow muted label="İlişikleri Sil" toggle="off" />
          </GuideStep>
        </ol>

        <p className="text-xs text-pretty text-muted-foreground">
          &quot;Etkinlik Uyarıları&quot; zaten açık gelir, ona dokunmayın. Süreyi değiştirmek
          isterseniz aboneliği silip yeniden ekleyin.
        </p>

        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="h-11 rounded-xl px-4 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            Vazgeç
          </button>
          <a
            href={subscribeHref}
            onClick={() => onOpenChange(false)}
            className="grid h-11 place-items-center rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground transition-[background-color,transform] duration-150 ease-out-strong hover:bg-primary/90 active:scale-[0.985]"
          >
            Anladım, abone ol
          </a>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function Strong({ children }: { children: ReactNode }) {
  return <span className="font-semibold text-foreground">{children}</span>;
}

function GuideStep({
  number,
  caption,
  children,
}: {
  number: number;
  caption: ReactNode;
  children: ReactNode;
}) {
  return (
    <li className="flex flex-col gap-2.5">
      <div
        aria-hidden
        className="flex flex-col gap-1.5 rounded-xl border border-border bg-muted/60 p-2.5"
      >
        {children}
      </div>
      <p className="flex items-start gap-2 text-sm text-pretty text-muted-foreground">
        <span className="grid size-5 shrink-0 place-items-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
          {number}
        </span>
        <span>{caption}</span>
      </p>
    </li>
  );
}

function PhoneHeader({ title, back = false }: { title: string; back?: boolean }) {
  return (
    <div className="relative flex h-6 items-center justify-center">
      {back && <ChevronLeft className="absolute left-0 size-3.5 text-muted-foreground" />}
      <span className="text-[0.6875rem] font-semibold">{title}</span>
    </div>
  );
}

type ToggleState = "on" | "off" | "turn-off";

function PhoneRow({
  label,
  trailing,
  chevron = false,
  toggle,
  muted = false,
  highlighted = false,
}: {
  label: string;
  trailing?: string;
  chevron?: boolean;
  toggle?: ToggleState;
  muted?: boolean;
  highlighted?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex h-8 items-center gap-1.5 rounded-lg bg-background px-2.5 text-[0.6875rem]",
        muted && "opacity-45",
        highlighted && "ring-2 ring-destructive ring-offset-1 ring-offset-muted",
      )}
    >
      <span className="flex-1 truncate font-medium">{label}</span>
      {trailing && <span className="text-muted-foreground">{trailing}</span>}
      {chevron && <ChevronRight className="size-3 text-muted-foreground" />}
      {toggle && <MiniToggle state={toggle} />}
    </div>
  );
}

/** A small iOS-style switch; "turn-off" loops from on to off to show the action. */
function MiniToggle({ state }: { state: ToggleState }) {
  const reduceMotion = useReducedMotion();
  const animate = state === "turn-off" && !reduceMotion;
  const isOn = state === "on";

  if (!animate) {
    return (
      <span
        className={cn(
          "relative h-4 w-7 shrink-0 rounded-full",
          isOn ? "bg-emerald-500" : "bg-muted-foreground/30",
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 size-3 rounded-full bg-white shadow-sm",
            isOn ? "right-0.5" : "left-0.5",
          )}
        />
      </span>
    );
  }

  const loop: Transition = {
    duration: 2.4,
    repeat: Infinity,
    times: [0, 0.35, 0.5, 1],
    ease: "easeInOut",
  };

  return (
    <motion.span
      className="relative h-4 w-7 shrink-0 rounded-full"
      animate={{
        backgroundColor: [
          "var(--color-emerald-500)",
          "var(--color-emerald-500)",
          "color-mix(in oklab, var(--muted-foreground) 30%, transparent)",
          "color-mix(in oklab, var(--muted-foreground) 30%, transparent)",
        ],
      }}
      transition={loop}
    >
      <motion.span
        className="absolute top-0.5 left-0.5 size-3 rounded-full bg-white shadow-sm"
        animate={{ x: [12, 12, 0, 0] }}
        transition={loop}
      />
    </motion.span>
  );
}
