import { Check, Copy } from "lucide-react";

import { siteConfig } from "@/config/site.config";

import type { CategoryRow } from "@/features/calendar/api/categories";
import { useCopy } from "@/features/calendar/hooks/use-copy";

const FEEDS = [
  { path: "/feeds/all.ics", text: "Bütün takvimler" },
  { path: "/feeds/dini-gunler.ics", text: "Tek takvim" },
  { path: "/feeds/subscribe.ics?k=dini-gunler,galatasaray", text: "Seçtiklerin, virgülle ayır" },
  {
    path: "/feeds/galatasaray.ics?alarm=30",
    text: "Maçtan önce hatırlatma: 15, 30 ya da 60 dakika",
  },
] as const;

/** The feeds are plain addresses, so another app can read them as well as a calendar can. */
export function FeedApiSection({ categories }: { categories: CategoryRow[] }) {
  return (
    <section id="gelistiriciler" className="scroll-mt-20">
      <h2 className="font-display text-2xl font-bold tracking-tight">Kendi uygulamanda kullan</h2>
      <p className="mt-2 max-w-2xl text-pretty text-muted-foreground">
        Her takvimin bir .ics adresi var. Anahtar ya da kayıt gerekmez, adresi olduğu gibi
        kullanabilirsin.
      </p>
      <ul className="mt-6 divide-y rounded-xl border">
        {FEEDS.map((feed) => (
          <FeedRow key={feed.path} {...feed} />
        ))}
      </ul>
      <p className="mt-4 text-sm text-pretty text-muted-foreground">
        Takvim adları:{" "}
        <span className="font-mono text-xs/6">
          {categories.map((category) => category.slug).join(", ")}
        </span>
      </p>
    </section>
  );
}

function FeedRow({ path, text }: { path: string; text: string }) {
  const { copied, copy } = useCopy();

  return (
    <li className="flex items-center gap-3 py-3 pr-2 pl-4">
      <div className="min-w-0 flex-1 md:flex md:items-baseline md:justify-between md:gap-6">
        <code className="block font-mono text-sm break-all">{path}</code>
        <span className="text-sm text-muted-foreground">{text}</span>
      </div>
      <button
        type="button"
        aria-label={copied ? "Kopyalandı" : `${path} adresini kopyala`}
        onClick={() => void copy(`${siteConfig.url}${path}`)}
        className="grid size-9 shrink-0 place-items-center rounded-lg text-muted-foreground transition-colors duration-150 outline-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
      >
        {copied ? (
          <Check aria-hidden className="size-4" />
        ) : (
          <Copy aria-hidden className="size-4" />
        )}
      </button>
    </li>
  );
}
