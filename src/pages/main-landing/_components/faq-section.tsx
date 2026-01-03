import { ChevronRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { H2 } from "@/components/typography";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function Faqs() {
  const { t } = useTranslation();

  const faqs = [
    {
      id: 1,
      question: t("landing-parts.faq.aboutPlusMed.question"),
      answer: t("landing-parts.faq.aboutPlusMed.answer"),
    },
    {
      id: 2,
      question: t("landing-parts.faq.onlineConsultation.question"),
      answer: (
        <>
          <p className="mb-3">
            {t("landing-parts.faq.onlineConsultation.description")}
          </p>
          <p className="mb-3">
            {t("landing-parts.faq.onlineConsultation.details")}
          </p>
          <p className="mb-3">
            {t("landing-parts.faq.onlineConsultation.doctorProcess")}
          </p>
          <p>{t("landing-parts.faq.onlineConsultation.documents")}</p>
        </>
      ),
    },
    {
      id: 3,
      question: t("landing-parts.faq.howToGetConsultation.question"),
      answer: (
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold text-foreground mb-2">
              {t(
                "landing-parts.faq.howToGetConsultation.methods.instant.title"
              )}
            </h4>
            <p className="text-muted-foreground">
              {t(
                "landing-parts.faq.howToGetConsultation.methods.instant.steps"
              )}
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-2">
              {t(
                "landing-parts.faq.howToGetConsultation.methods.appointment.title"
              )}
            </h4>
            <p className="text-muted-foreground">
              {t(
                "landing-parts.faq.howToGetConsultation.methods.appointment.steps"
              )}
            </p>
          </div>
        </div>
      ),
    },
    {
      id: 4,
      question: t("landing-parts.faq.doctorsInfo.question"),
      answer: t("landing-parts.faq.doctorsInfo.answer"),
    },
    {
      id: 5,
      question: t("landing-parts.faq.pricing.question"),
      answer: (
        <>
          <p className="mb-3">{t("landing-parts.faq.pricing.minutePrice")}</p>
          <p className="mb-3">{t("landing-parts.faq.pricing.paymentMethod")}</p>
          <p className="font-semibold text-foreground">
            {t("landing-parts.faq.pricing.importantNote")}
          </p>
        </>
      ),
    },
    {
      id: 6,
      question: t("landing-parts.faq.availability.question"),
      answer: t("landing-parts.faq.availability.answer"),
    },
  ];

  return (
    <div className="w-full !mb-10">
      <div className="container mx-auto">
        <div className="flex flex-col gap-5">
          <H2 className="border-none">{t("landing-parts.faq.title", "FAQ")}</H2>
          <Accordion
            type="single"
            collapsible
            defaultValue="item-0"
            className="space-y-4"
          >
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.id}
                value={`item-${index}`}
                className="overflow-hidden bg-muted-400 shadow-sm rounded-[50px] transition-all duration-300 border border-primary !border-b !mb-0"
              >
                <AccordionTrigger
                  trigger={
                    <div className="flex-shrink-0">
                      <div className="w-5 h-5 lg:w-10 lg:h-10 rounded-full flex items-center justify-center transition-colors duration-200 bg-[hsl(348,81%,94%)]">
                        <ChevronRight className="w-5 h-5 lg:w-6 lg:h-6 text-primary transition-transform duration-500 ease-out group-data-[state=open]:rotate-90" />
                      </div>
                    </div>
                  }
                  className="w-full flex justify-between items-center p-6 lg:p-8 text-left transition-colors duration-200 group hover:no-underline"
                >
                  <span className="text-lg lg:text-xl font-semibold text-foreground pr-4 group-hover:text-primary transition-colors font-title">
                    {faq.question}
                  </span>
                </AccordionTrigger>
                <AccordionContent
                  className="px-6 lg:px-8 pb-6 lg:pb-8 bg-muted/20 overflow-hidden
    transition-all duration-700 ease-out
    data-[state=open]:max-h-[1000px] data-[state=open]:opacity-100
    data-[state=closed]:max-h-0 data-[state=closed]:opacity-0"
                >
                  <div className="text-base lg:text-lg text-muted-foreground leading-relaxed pt-4 font-manrope">
                    {faq.answer}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </div>
  );
}
