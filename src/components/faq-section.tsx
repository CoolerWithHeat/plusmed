import { Minus, Plus } from "lucide-react";
import { useTranslation } from "react-i18next";
import { H2 } from "./typography";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "./ui/accordion";

export default function Faqs() {
    const { t } = useTranslation();

    const faqs = [
        {
            id: 1,
            question: t("landing-parts.faq.aboutXMed.question"),
            answer: t("landing-parts.faq.aboutXMed.answer"),
        },
        {
            id: 2,
            question: t("landing-parts.faq.onlineConsultation.question"),
            answer: (
                <>
                    <p className="mb-3">{t("landing-parts.faq.onlineConsultation.description")}</p>
                    <p className="mb-3">{t("landing-parts.faq.onlineConsultation.details")}</p>
                    <p className="mb-3">{t("landing-parts.faq.onlineConsultation.doctorProcess")}</p>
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
                            {t("landing-parts.faq.howToGetConsultation.methods.instant.title")}
                        </h4>
                        <p className="text-muted-foreground">
                            {t("landing-parts.faq.howToGetConsultation.methods.instant.steps")}
                        </p>
                    </div>
                    <div>
                        <h4 className="font-semibold text-foreground mb-2">
                            {t("landing-parts.faq.howToGetConsultation.methods.appointment.title")}
                        </h4>
                        <p className="text-muted-foreground">
                            {t("landing-parts.faq.howToGetConsultation.methods.appointment.steps")}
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
        <section className="w-full container overflow-hidden py-16 px-2 mx-auto">
            <div className="w-full lg:max-w-5xl max-w-full mx-auto flex flex-col gap-5">
                <H2 className="border-none">{t("landing-parts.faq.title", "FAQ")}</H2>
                <div className="max-w-full mx-auto">
                    <Accordion
                        type="single"
                        collapsible
                        defaultValue="item-0"
                        className="space-y-6"
                    >
                        {faqs.map((faq, index) => (
                            <AccordionItem
                                key={faq.id}
                                value={`item-${index}`}
                                className="overflow-hidden bg-muted-400 shadow-sm rounded-3xl transition-all duration-200 border border-grey-200"
                            >
                                <AccordionTrigger
                                    trigger={
                                        <div className="flex-shrink-0 ml-4">
                                            <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-200">
                                                <div className="relative">
                                                    <Plus className="w-5 h-5 lg:w-6 lg:h-6 text-primary transition-all duration-300 ease-in-out group-data-[state=open]:rotate-45 group-data-[state=open]:opacity-0" />
                                                    <Minus className="w-5 h-5 lg:w-6 lg:h-6 text-primary absolute inset-0 transition-all duration-300 ease-in-out group-data-[state=closed]:rotate-45 group-data-[state=closed]:opacity-0" />
                                                </div>
                                            </div>
                                        </div>
                                    }
                                    className="w-full flex justify-between items-center p-6 lg:p-8 text-left hover:bg-muted/50 transition-colors duration-200 group hover:no-underline"
                                >
                                    <span className="text-lg lg:text-xl font-semibold text-foreground pr-4 group-hover:text-primary transition-colors font-title">
                                        {faq.question}
                                    </span>
                                </AccordionTrigger>
                                <AccordionContent className="px-6 lg:px-8 pb-6 lg:pb-8 bg-muted/20 data-[state=open]:animate-in data-[state=open]:slide-in-from-top-2 duration-200">
                                    <div className="text-base lg:text-lg text-muted-foreground leading-relaxed pt-4 font-manrope">
                                        {faq.answer}
                                    </div>
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
            </div>
        </section>
    );
}