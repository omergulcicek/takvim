import { siteConfig } from "@/config/site.config";

import { Button } from "@/components/ui/button";

const { email, linkedin, twitter } = siteConfig.links;
const MAIL_HREF = `mailto:${email}?subject=${encodeURIComponent("Takvim hakkında")}`;

/** There are no accounts, so a message is the only way to hear from the people who subscribed. */
export function FeedbackSection() {
  return (
    <section
      id="geri-bildirim"
      className="flex scroll-mt-20 flex-col gap-6 rounded-2xl border p-6 sm:p-8 md:flex-row md:items-center md:justify-between md:gap-12"
    >
      <div className="max-w-lg">
        <h2 className="font-display text-2xl font-bold tracking-tight">Bana yaz</h2>
        <p className="mt-2 text-pretty text-muted-foreground">
          Üyelik olmadığı için Takvim&apos;i kimin kullandığını ve ne düşündüğünü bilmiyorum.
          Kullanıyorsan neyi beğendiğini, neyi eksik bulduğunu yaz. Tek cümle bile yeter.
        </p>
      </div>
      <div className="flex flex-col items-start gap-3">
        <Button asChild variant="secondary" className="h-10 rounded-lg">
          <a href={MAIL_HREF}>{email}</a>
        </Button>
        <p className="text-sm text-muted-foreground">
          ya da{" "}
          <a href={twitter} target="_blank" rel="noreferrer" className="text-link">
            X
          </a>{" "}
          ve{" "}
          <a href={linkedin} target="_blank" rel="noreferrer" className="text-link">
            LinkedIn
          </a>{" "}
          üzerinden
        </p>
      </div>
    </section>
  );
}
