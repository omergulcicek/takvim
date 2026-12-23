import type { ReactNode } from "react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

type FaqItem = { question: string; answer: ReactNode };

const FAQ_ITEMS: readonly FaqItem[] = [
  {
    question: "Abone olunca ne oluyor?",
    answer:
      "Seçtiğin günler takvim uygulamanda ayrı bir takvim olarak görünür. Yeni eklenen günler ve maç skorları kendiliğinden gelir. Kendi etkinliklerin olduğu gibi kalır.",
  },
  {
    question: "Güncellemeler ne sıklıkta gelir?",
    answer:
      "Buna takvim uygulaman karar verir. Genelde birkaç saatte bir yeniler, bazen 24 saati bulabilir.",
  },
  {
    question: "Seçimimi sonradan değiştirebilir miyim?",
    answer:
      "Mevcut aboneliğin içindeki seçim değişmez. Eski aboneliği kaldır, yeni seçiminle yeniden abone ol.",
  },
  {
    question: "Aboneliği nasıl kaldırırım?",
    answer:
      "Takvim uygulamandaki takvim listesinden bu takvimi bul ve aboneliği kaldır. Eklenen günlerin hepsi birlikte gider, kendi etkinliklerine bir şey olmaz.",
  },
  {
    question: "Her takvim ayrı renkte görünebilir mi?",
    answer:
      "Evet, tek tek abone olursan. Birkaçını birlikte eklersen takvim uygulaman onları tek takvim ve tek renk olarak gösterir.",
  },
  {
    question: "Dini günlerin tarihleri nereden geliyor?",
    answer:
      "Miladi karşılıkları Diyanet İşleri Başkanlığı'nın yayımladığı tarihlere göre hesaplanıyor.",
  },
  {
    question: "Aradığım gün neden yok?",
    answer: (
      <>
        Günü kesin bilinmeyen olayları eklemiyorum. 23 Nisan gibi resmî tatiller de yok çünkü
        telefonundaki tatil takviminde zaten var. Eksik gördüğün bir gün varsa{" "}
        <a href="#geri-bildirim" className="text-link">
          bana yaz
        </a>
        .
      </>
    ),
  },
];

export function FaqSection() {
  return (
    <section id="sss" className="scroll-mt-20">
      <h2 className="font-display text-2xl font-bold tracking-tight">Sık sorulanlar</h2>
      <Accordion type="single" collapsible className="mt-4">
        {FAQ_ITEMS.map((item) => (
          <AccordionItem key={item.question} value={item.question}>
            <AccordionTrigger className="text-base hover:no-underline">
              {item.question}
            </AccordionTrigger>
            <AccordionContent className="max-w-2xl text-base text-pretty text-muted-foreground">
              {item.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
