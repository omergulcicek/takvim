import { useEffect, useState } from "react";
import type { MouseEvent, ReactNode } from "react";

import { Menu } from "lucide-react";

import { siteConfig } from "@/config/site.config";

import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { CalendarMark } from "@/components/ui/svgs/calendarMark";
import { GithubDark } from "@/components/ui/svgs/githubDark";
import {
  HEADER_NAV,
  navTargetHref,
  scrollToNavTarget,
  SITE_SECTIONS,
} from "@/features/calendar/data/site-nav";
import type { NavTarget } from "@/features/calendar/data/site-nav";

function NavLink({
  target,
  children,
  className,
  onNavigate,
}: {
  target: NavTarget;
  children: ReactNode;
  className?: string;
  onNavigate?: () => void;
}) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    scrollToNavTarget(target);
    onNavigate?.();
  }

  return (
    <a href={navTargetHref(target)} onClick={handleClick} className={className}>
      {children}
    </a>
  );
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Sayfanın en üstünde header zeminle bütünleşir; kaydırınca cam yüzey belirir.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-[background-color,border-color] duration-300 ease-out-strong",
        scrolled
          ? "border-border/70 bg-background/75 backdrop-blur-xl"
          : "border-transparent bg-transparent",
      )}
    >
      <nav className="mx-auto flex h-16 w-full max-w-7xl items-center gap-3 px-4">
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              static
              className="-ml-2 size-9 md:hidden"
              aria-label="Menüyü aç"
            >
              <Menu className="size-5" strokeWidth={1.75} />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[min(100%,20rem)]">
            <SheetHeader className="text-left">
              <SheetTitle className="flex items-center gap-2 font-display text-lg">
                <CalendarMark className="size-6" aria-hidden />
                Takvim
              </SheetTitle>
            </SheetHeader>
            <nav className="mt-6 flex flex-col gap-1 px-2">
              {HEADER_NAV.map((item) => (
                <NavLink
                  key={item.label}
                  target={item.target}
                  onNavigate={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-base text-foreground transition-colors duration-150 ease-out-strong hover:bg-accent"
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </SheetContent>
        </Sheet>

        <NavLink
          target="top"
          className="group flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-foreground"
        >
          <CalendarMark
            className="size-7 shrink-0 transition-transform duration-300 ease-out-strong group-hover:-rotate-6"
            aria-hidden
          />
          Takvim
        </NavLink>

        <div className="ml-6 hidden flex-1 items-center gap-1 md:flex">
          {HEADER_NAV.map((item) => (
            <NavLink
              key={item.label}
              target={item.target}
              className="rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors duration-150 ease-out-strong hover:bg-accent/70 hover:text-foreground"
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-2">
          <Button variant="ghost" size="icon" static asChild className="size-9 rounded-full">
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              title="GitHub"
            >
              <GithubDark className="size-[18px]" aria-hidden />
            </a>
          </Button>
          <Button asChild variant="brand" size="sm" className="h-9 rounded-full px-4 text-sm">
            <NavLink target={SITE_SECTIONS.abonelik}>Abone ol</NavLink>
          </Button>
        </div>
      </nav>
    </header>
  );
}
