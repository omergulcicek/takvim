import { siteConfig } from "@/config/site.config";

import { BuyMeACoffeeButton } from "@/components/shared/BuyMeACoffeeButton";
import { CalendarMark } from "@/components/ui/svgs/calendarMark";
import { GitscoutMark } from "@/components/ui/svgs/gitscoutMark";
import { VirastackMark } from "@/components/ui/svgs/virastackMark";

const linkClass =
  "rounded-sm underline-offset-4 outline-none hover:text-foreground hover:underline focus-visible:ring-2 focus-visible:ring-ring";

const PROJECTS = [
  {
    name: "ViraStack",
    text: "Frontend öğrenmek ve projeye başlamak için ücretsiz kaynaklar",
    href: "https://virastack.com/tr",
    Icon: VirastackMark,
  },
  {
    name: "Gitscout",
    text: "GitHub profilini karta çevirir, sıralamadaki yerini gösterir",
    href: "https://gitscout.io/tr",
    Icon: GitscoutMark,
  },
] as const;

export function Footer() {
  return (
    <footer className="border-t text-sm text-muted-foreground">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-8 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-2">
            <p className="flex items-center gap-2.5 font-display text-xl font-bold tracking-tight text-foreground">
              <CalendarMark aria-hidden className="size-8" />
              Takvim
            </p>
            <p>Ücretsiz ve açık kaynak takvim aboneliği.</p>
          </div>
          <BuyMeACoffeeButton size="sm" className="self-start sm:self-auto" />
        </div>
        <div className="border-t pt-5">
          <h2 className="text-xs">Diğer projelerim</h2>
          <ul className="-mx-2 mt-2 grid gap-1 md:grid-cols-2 md:gap-4">
            {PROJECTS.map(({ name, text, href, Icon }) => (
              <li key={name}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-lg p-2 transition-colors duration-150 outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Icon aria-hidden className="size-7 shrink-0" />
                  <span className="min-w-0">
                    <span className="block font-medium text-foreground">{name}</span>
                    <span className="block text-pretty">{text}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t pt-5 text-xs">
          <p>
            Yapan:{" "}
            <a
              href="https://omergulcicek.com"
              target="_blank"
              rel="noreferrer"
              className={linkClass}
            >
              Ömer Gülçiçek
            </a>
          </p>
          <div className="flex gap-4">
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noreferrer"
              className={linkClass}
            >
              GitHub
            </a>
            <a href="/#geri-bildirim" className={linkClass}>
              Geri bildirim
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
