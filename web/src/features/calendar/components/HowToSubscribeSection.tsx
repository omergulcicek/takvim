import { Apple } from "@/components/ui/svgs/apple";
import { Google } from "@/components/ui/svgs/google";
import { MicrosoftOutlook } from "@/components/ui/svgs/microsoftOutlook";

const GUIDES = [
  {
    app: "iPhone ve Mac",
    Icon: Apple,
    text: "Düğmeye bas, açılan ekranda aboneliği onayla. Ekran açılmazsa bağlantıyı kopyala ve Takvim uygulamasındaki Takvim Aboneliği Ekle adımına yapıştır.",
    helpUrl: "https://support.apple.com/tr-tr/102301",
    helpLabel: "Apple Destek",
  },
  {
    app: "Google ve Android",
    Icon: Google,
    text: "Bilgisayardan ekle, telefonuna da gelir. Google'ın telefon uygulaması bağlantıyla takvim eklemeyi desteklemiyor.",
    helpUrl: "https://support.google.com/calendar/answer/37100?hl=tr",
    helpLabel: "Google Destek",
  },
  {
    app: "Outlook",
    Icon: MicrosoftOutlook,
    text: "Düğme Outlook'u tarayıcıda açar, takvimi oradan eklersin. Açılmazsa bağlantıyı kopyala, Takvim ekle altındaki Web'den abone ol adımına yapıştır.",
    helpUrl:
      "https://support.microsoft.com/tr-tr/outlook/import-or-subscribe-to-a-calendar-in-outlook-com-or-outlook-on-the-web",
    helpLabel: "Microsoft Destek",
  },
] as const;

export function HowToSubscribeSection() {
  return (
    <section id="nasil-eklerim" className="scroll-mt-20">
      <h2 className="font-display text-2xl font-bold tracking-tight">Nasıl eklenir</h2>
      <ul className="mt-6 grid gap-8 md:grid-cols-3">
        {GUIDES.map(({ app, Icon, text, helpUrl, helpLabel }) => (
          <li key={app} className="flex flex-col items-start gap-2">
            <h3 className="flex items-center gap-2 font-medium">
              <Icon aria-hidden className="size-4 fill-foreground" />
              {app}
            </h3>
            <p className="text-sm text-pretty text-muted-foreground">{text}</p>
            <a href={helpUrl} target="_blank" rel="noreferrer" className="text-link text-sm">
              {helpLabel}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
