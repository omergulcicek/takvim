import { useState } from "react";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import { cn } from "@/lib/utils";

import { Apple } from "@/components/ui/svgs/apple";
import { Google } from "@/components/ui/svgs/google";
import { MicrosoftOutlook } from "@/components/ui/svgs/microsoftOutlook";
import {
  SECTION_DESC_CLASS,
  SECTION_EYEBROW_CLASS,
  SECTION_HEADING_CLASS,
  SECTION_SCROLL_CLASS,
  SITE_SECTIONS,
} from "@/features/calendar/data/site-nav";
import { easeOut } from "@/features/calendar/helpers/motion";

type DeviceGuide = "apple" | "google" | "outlook";

const DEVICE_ICONS: Record<DeviceGuide, typeof Apple> = {
  apple: Apple,
  google: Google,
  outlook: MicrosoftOutlook,
};

type DeviceGuideContent = {
  label: string;
  steps: string[];
  note?: string;
  helpUrl: string;
  helpLabel: string;
};

const DEVICE_GUIDES: Record<DeviceGuide, DeviceGuideContent> = {
  apple: {
    label: "iPhone / Mac",
    steps: [
      "Abonelik bölümündeki URL’yi kopyalayın. iPhone veya Mac’te “Abone ol” düğmesi Takvim uygulamasını doğrudan açabilir.",
      "iPhone / iPad: Takvim uygulamasını açın → Takvimler → Takvim Ekle → Takvim Aboneliği Ekle → URL’yi yapıştırın → Abone Ol.",
      "Mac: Takvim → Dosya → Yeni Takvim Aboneliği → URL’yi yapıştırın → Abone Ol.",
      "Takvime bir ad ve renk verin. Hesap olarak iCloud seçerseniz aynı Apple Hesabıyla giriş yaptığınız diğer cihazlarda da görünür.",
    ],
    note: "Bu bir aboneliktir; etkinlikler kaynak güncellendikçe otomatik yenilenir.",
    helpUrl: "https://support.apple.com/tr-tr/102301",
    helpLabel: "Apple Destek: Takvim aboneliği ekleme",
  },
  google: {
    label: "Google / Android",
    steps: [
      "Abonelik URL’sini kopyalayın (https:// ile başlayan tam adres).",
      "Bilgisayarda calendar.google.com adresini tarayıcıda açın. URL ile takvim ekleme mobil uygulamada yapılamaz; ekleme sonrası telefona senkronize olur.",
      "Sol tarafta Diğer takvimler bölümünün yanındaki + simgesine tıklayın → URL’den abone ol.",
      "URL’yi yapıştırıp Takvim ekle’ye tıklayın. Takvim, sol menüde Diğer takvimler altında görünür.",
      "Telefonda görmek için Google Takvim uygulamasını açın → menü → ilgili takvimin yanındaki kutuyu işaretleyin.",
    ],
    note: "Güncellemeler birkaç saatte bir gelir; hemen görünmeyebilir.",
    helpUrl: "https://support.google.com/calendar/answer/37100?hl=tr",
    helpLabel: "Google Destek: URL ile takvim ekleme",
  },
  outlook: {
    label: "Outlook",
    steps: [
      "Abonelik URL’sini kopyalayın.",
      "outlook.com veya web üzerinde Outlook’ta oturum açın ve Takvim bölümüne geçin.",
      "Takvim ekle → Web’den abone ol.",
      "URL’yi yapıştırıp İçeri aktar’a tıklayın.",
    ],
    note: "Abonelik, .ics dosyası indirip yüklemekten farklıdır: kaynak değiştikçe takviminiz de güncellenir (genelde birkaç saatte bir, bazen 24 saate kadar sürebilir). Dosyadan yükleme tek seferlik kalır.",
    helpUrl:
      "https://support.microsoft.com/tr-tr/outlook/import-or-subscribe-to-a-calendar-in-outlook-com-or-outlook-on-the-web",
    helpLabel: "Microsoft Destek: Takvime abone olma",
  },
};

export function HowToSubscribeSection() {
  const [deviceGuide, setDeviceGuide] = useState<DeviceGuide>("apple");
  const prefersReducedMotion = useReducedMotion();
  const guide = DEVICE_GUIDES[deviceGuide];

  return (
    <section
      id={SITE_SECTIONS.nasilEkle}
      className={cn(
        SECTION_SCROLL_CLASS,
        "mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16",
      )}
    >
      <div className="flex flex-col gap-3">
        <p className={SECTION_EYEBROW_CLASS}>Kurulum</p>
        <h2 className={SECTION_HEADING_CLASS}>Nasıl eklerim?</h2>
        <p className={SECTION_DESC_CLASS}>
          Abone ol düğmesi çoğu zaman yeterli. Olmazsa uygulamanızı seçin, adımları izleyin; bir
          dakikadan kısa sürer.
        </p>

        <div role="tablist" aria-label="Takvim uygulaması" className="mt-5 flex flex-col gap-2">
          {(Object.keys(DEVICE_GUIDES) as DeviceGuide[]).map((key) => {
            const Icon = DEVICE_ICONS[key];
            const selected = deviceGuide === key;

            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={selected}
                className={cn(
                  "flex items-center gap-3 rounded-2xl border px-4 py-3.5 text-left",
                  "transition-[background-color,border-color,color] duration-150 ease-out-strong",
                  selected
                    ? "border-white/15 bg-card text-foreground shadow-[0_20px_40px_-24px_rgb(0_0_0/0.9)]"
                    : "border-transparent text-muted-foreground hover:bg-card/60 hover:text-foreground",
                )}
                onClick={() => setDeviceGuide(key)}
              >
                <span className="grid size-9 place-items-center rounded-xl bg-background/70 shadow-surface">
                  <Icon aria-hidden className="size-4" />
                </span>
                <span className="flex-1 text-sm font-semibold">{DEVICE_GUIDES[key].label}</span>
                <span
                  className={cn(
                    "size-1.5 rounded-full bg-brand transition-opacity duration-150",
                    selected ? "opacity-100" : "opacity-0",
                  )}
                  aria-hidden
                />
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-6 sm:p-8">
        <AnimatePresence initial={false} mode="wait">
          <motion.div
            key={deviceGuide}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    y: -8,
                    filter: "blur(4px)",
                    transition: { duration: 0.15, ease: easeOut },
                  }
            }
            transition={{ duration: 0.25, ease: easeOut }}
          >
            <ol className="relative">
              {guide.steps.map((step, index) => {
                const stepNumber = index + 1;
                const isLast = index === guide.steps.length - 1;

                return (
                  <li key={step} className="relative flex gap-4 pb-6 last:pb-0">
                    {!isLast ? (
                      <span
                        aria-hidden
                        className="absolute top-9 bottom-1 left-[17px] w-px bg-gradient-to-b from-border to-transparent"
                      />
                    ) : null}
                    <span
                      className={cn(
                        "relative z-10 flex size-9 shrink-0 items-center justify-center rounded-full font-display text-sm font-bold tabular-nums",
                        index === 0
                          ? "bg-brand text-brand-foreground"
                          : "bg-background text-foreground shadow-surface",
                      )}
                      aria-hidden
                    >
                      {stepNumber}
                    </span>
                    <p className="min-w-0 flex-1 pt-1.5 text-[15px] text-pretty text-foreground/80">
                      <span className="sr-only">Adım {stepNumber}: </span>
                      {step}
                    </p>
                  </li>
                );
              })}
            </ol>
            {guide.note && (
              <p className="mt-6 rounded-2xl bg-background/60 px-4 py-3 text-sm text-pretty text-muted-foreground shadow-surface">
                {guide.note}
              </p>
            )}
            <p className="mt-4 text-sm">
              <a
                href={guide.helpUrl}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-brand underline-offset-4 transition-opacity duration-150 hover:underline"
              >
                {guide.helpLabel} ↗
              </a>
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
