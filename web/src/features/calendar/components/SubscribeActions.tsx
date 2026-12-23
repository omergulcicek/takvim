import { useEffect, useState } from "react";
import type { MouseEvent } from "react";

import { Check, Link2 } from "lucide-react";

import { ALARM_MINUTES } from "@/lib/feeds/alarm";
import type { AlarmMinutes } from "@/lib/feeds/alarm";
import type { CalendarApp } from "@/lib/feeds/calendar-app-urls";
import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import { Apple } from "@/components/ui/svgs/apple";
import { Google } from "@/components/ui/svgs/google";
import { MicrosoftOutlook } from "@/components/ui/svgs/microsoftOutlook";
import { AppleAlarmGuideDialog } from "@/features/calendar/components/AppleAlarmGuideDialog";
import { useCopy } from "@/features/calendar/hooks/use-copy";
import type { useSubscription } from "@/features/calendar/hooks/use-subscription";

const APPS = {
  apple: { label: "Apple Takvim", Icon: Apple },
  google: { label: "Google Takvim", Icon: Google },
  outlook: { label: "Outlook", Icon: MicrosoftOutlook },
} as const satisfies Record<CalendarApp, unknown>;

const APP_ORDER: readonly CalendarApp[] = ["apple", "google", "outlook"];

function alarmLabel(minutes: AlarmMinutes): string {
  return minutes === 60 ? "1 saat" : `${minutes} dk`;
}

const ALARM_OPTIONS: readonly { value: AlarmMinutes | null; label: string }[] = [
  { value: null, label: "Kapalı" },
  ...ALARM_MINUTES.map((minutes) => ({ value: minutes, label: alarmLabel(minutes) })),
];

type Device = "apple" | "android" | "other";

/** Apple until the browser says otherwise, as most subscribers use it. */
function useDevice(): Device {
  const [device, setDevice] = useState<Device>("apple");

  useEffect(() => {
    if (/Android/.test(navigator.userAgent)) setDevice("android");
    else if (!/iPhone|iPad|Macintosh/.test(navigator.userAgent)) setDevice("other");
  }, []);

  return device;
}

type SubscribeActionsProps = {
  subscription: ReturnType<typeof useSubscription>;
  selectedCount: number;
};

export function SubscribeActions({ subscription, selectedCount }: SubscribeActionsProps) {
  const { feedUrl, links, alarm, setAlarm, hasTimedEvents } = subscription;
  const [guideOpen, setGuideOpen] = useState(false);
  const { copied, copy } = useCopy();
  const device = useDevice();
  const primary: CalendarApp = device === "apple" ? "apple" : "google";

  if (!links) {
    return (
      <p className="rounded-xl border border-dashed border-input px-4 py-6 text-center text-sm text-muted-foreground">
        Abone olmak için en az bir takvim seç.
      </p>
    );
  }

  const linkProps = (app: CalendarApp) => ({
    href: links[app],
    ...(app === "apple" ? {} : { target: "_blank", rel: "noreferrer" }),
    onClick: (event: MouseEvent<HTMLAnchorElement>) => {
      // Apple's own screen can drop the reminders, so the step is shown before leaving.
      if (app !== "apple" || alarm == null) return;
      event.preventDefault();
      setGuideOpen(true);
    },
  });
  const { label: primaryLabel, Icon: PrimaryIcon } = APPS[primary];

  return (
    <div className="flex flex-col gap-3">
      {hasTimedEvents ? <AlarmPicker alarm={alarm} onChange={setAlarm} /> : null}

      <Button asChild variant="brand" className="h-11 rounded-lg">
        <a {...linkProps(primary)}>
          <PrimaryIcon aria-hidden className={cn(primary === "apple" && "fill-current")} />
          {primaryLabel}&apos;e ekle
        </a>
      </Button>

      {device === "android" ? (
        <p className="text-sm text-pretty text-muted-foreground">
          Google bunu telefonda desteklemiyor. Bilgisayarda ekle, telefonuna da gelir.
        </p>
      ) : null}

      <div className="grid grid-cols-2 gap-2">
        {APP_ORDER.filter((app) => app !== primary).map((app) => {
          const { label, Icon } = APPS[app];
          return (
            <Button key={app} asChild variant="secondary" className="h-9 rounded-lg font-normal">
              <a {...linkProps(app)}>
                <Icon aria-hidden className={cn(app === "apple" && "fill-current")} />
                {label}
              </a>
            </Button>
          );
        })}
      </div>

      <div className="flex items-center justify-between gap-3 text-sm text-muted-foreground">
        <span className="tabular-nums">{selectedCount} takvim seçili</span>
        <button
          type="button"
          onClick={() => void copy(feedUrl)}
          className="inline-flex items-center gap-1.5 rounded-sm transition-colors duration-150 outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
        >
          {copied ? (
            <Check aria-hidden className="size-4" />
          ) : (
            <Link2 aria-hidden className="size-4" />
          )}
          <span aria-live="polite">{copied ? "Kopyalandı" : "Bağlantıyı kopyala"}</span>
        </button>
      </div>

      {alarm != null ? (
        <AppleAlarmGuideDialog
          open={guideOpen}
          onOpenChange={setGuideOpen}
          subscribeHref={links.apple}
          alarmLabel={alarmLabel(alarm)}
        />
      ) : null}
    </div>
  );
}

type AlarmPickerProps = {
  alarm: AlarmMinutes | null;
  onChange: (alarm: AlarmMinutes | null) => void;
};

function AlarmPicker({ alarm, onChange }: AlarmPickerProps) {
  return (
    <fieldset className="min-w-0">
      <legend className="sr-only">Maç hatırlatması</legend>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span aria-hidden className="text-sm font-medium">
          Maç hatırlatması
        </span>
        <div className="flex rounded-lg bg-muted p-0.5">
          {ALARM_OPTIONS.map((option) => (
            <label
              key={option.label}
              className={cn(
                "flex h-8 cursor-pointer items-center rounded-md px-2.5 text-sm select-none",
                "transition-colors duration-150 has-focus-visible:ring-2 has-focus-visible:ring-ring",
                alarm === option.value
                  ? "bg-foreground/15 text-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <input
                type="radio"
                name="feed-alarm"
                className="sr-only"
                checked={alarm === option.value}
                onChange={() => onChange(option.value)}
              />
              {option.label}
            </label>
          ))}
        </div>
      </div>
      {alarm != null ? (
        <p className="mt-2 text-sm text-pretty text-muted-foreground">
          Apple Takvim&apos;de çalışır. Google ve Outlook hatırlatmayı göstermeyebilir.
        </p>
      ) : null}
    </fieldset>
  );
}
