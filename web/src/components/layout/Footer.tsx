import { siteConfig } from "@/config/site.config";

import { BuyMeACoffeeButton } from "@/components/shared/BuyMeACoffeeButton";
import { CalendarMark } from "@/components/ui/svgs/calendarMark";

const VIRASTACK_START_URL = "https://www.virastack.com/start";
const AUTHOR_URL = "https://omergulcicek.com/";

const linkClass =
  "text-muted-foreground underline-offset-4 transition-colors duration-150 hover:text-foreground";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border/70">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-14 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex max-w-sm flex-col gap-3">
          <p className="flex items-center gap-2.5 font-display text-lg font-bold tracking-tight">
            <CalendarMark className="size-7 shrink-0" aria-hidden />
            Takvim
          </p>
          <p className="text-sm text-pretty text-muted-foreground">
            Saatli maarif takviminin abone olunabilen hâli. Dini günler, tarih, edebiyat ve futbol;
            telefonunuzun takviminde.
          </p>
        </div>

        <div className="flex gap-16 text-sm">
          <div className="flex flex-col gap-2.5">
            <p className="font-medium text-foreground">Proje</p>
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noreferrer"
              className={linkClass}
            >
              GitHub
            </a>
            <a
              href={`${siteConfig.links.github}/issues/new`}
              target="_blank"
              rel="noreferrer"
              className={linkClass}
            >
              Etkinlik öner
            </a>
          </div>
          <div className="flex flex-col gap-2.5">
            <p className="font-medium text-foreground">Yapan</p>
            <a href={AUTHOR_URL} target="_blank" rel="noreferrer" className={linkClass}>
              omergulcicek.com
            </a>
            <a href={VIRASTACK_START_URL} target="_blank" rel="noreferrer" className={linkClass}>
              ViraStack Start
            </a>
            <BuyMeACoffeeButton size="sm" className="mt-1 self-start" />
          </div>
        </div>
      </div>
      <div className="border-t border-border/50">
        <p className="mx-auto max-w-7xl px-4 py-5 text-xs text-muted-foreground/70">
          Etkinlikler kaynaklarından derlenir; bir hata görürseniz GitHub'dan bildirebilirsiniz.
        </p>
      </div>
    </footer>
  );
}
