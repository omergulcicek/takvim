import { siteConfig } from "@/config/site.config";

import { Button } from "@/components/ui/button";
import { CalendarMark } from "@/components/ui/svgs/calendarMark";
import { GithubDark } from "@/components/ui/svgs/githubDark";

const NAV = [
  { label: "Nasıl eklenir", href: "#nasil-eklerim" },
  { label: "Sorular", href: "#sss" },
  { label: "API", href: "#gelistiriciler" },
] as const;

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between gap-3 px-4 sm:px-6">
        <a
          href="/"
          className="group flex items-center gap-2.5 rounded-sm font-display text-xl font-bold tracking-tight outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <CalendarMark
            aria-hidden
            className="size-8 transition-[rotate] duration-300 ease-out-strong group-hover:-rotate-6"
          />
          Takvim
        </a>
        <nav aria-label="Ana menü" className="ml-4 hidden items-center gap-6 md:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-sm text-sm font-medium text-muted-foreground transition-colors duration-150 outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <Button asChild variant="ghost" size="icon">
            <a href={siteConfig.links.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <GithubDark aria-hidden />
            </a>
          </Button>
          <Button asChild variant="brand" size="sm" className="text-sm">
            <a href="#abonelik">Abone ol</a>
          </Button>
        </div>
      </div>
    </header>
  );
}
