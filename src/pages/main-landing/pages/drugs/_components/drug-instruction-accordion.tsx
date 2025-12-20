import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components";
import { ChevronRight, Minus } from "lucide-react";
import { useTranslation } from "react-i18next";

const DrugInstructionAccordion = ({data, title}: {data: { title: string, body: string }[], title: string}) => {
    const { t } = useTranslation()

    console.log(data);
    
	return (
        <div className="w-full px-10 space-y-4 my-8">
            <h1 className={"text-foreground text-xl font-semibold font-montserrat "}>
					{t(`landing-parts.pages.drugs.instruction ${title}`)}
				</h1>
            <Accordion
                type="single"
                collapsible
                defaultValue="item-0"
                className="space-y-4"
            >
                {data?.map((ins, idx) => (
                    <AccordionItem
                        key={ins.title}
                        value={`item-${idx}`}
                        className="overflow-hidden bg-muted-400 shadow-sm rounded-[50px] transition-all duration-300 border border-primary !border-b !mb-0"
                    >
                        <AccordionTrigger
                            trigger={
                                <div className="flex-shrink-0">
                                    <div className="w-5 h-5 lg:w-10 lg:h-10 rounded-full flex items-center justify-center transition-colors duration-200 bg-primary">
                                        <ChevronRight className="w-5 h-5 lg:w-6 lg:h-6 text-white transition-transform duration-500 ease-out group-data-[state=open]:rotate-90" />
                                    </div>
                                </div>
                            }
                            className="w-full flex justify-between items-center p-6 lg:p-8 text-left transition-colors duration-200 group hover:no-underline"
                        >
                            <span className="text-lg lg:text-xl font-semibold text-foreground pr-4 group-hover:text-primary transition-colors font-title">
                                {ins.title}
                            </span>
                        </AccordionTrigger>
                        <AccordionContent
                            className="px-6 lg:px-8 pb-6 lg:pb-8 bg-muted/20 overflow-hidden
        transition-all duration-700 ease-out
        data-[state=open]:max-h-[1000px] data-[state=open]:opacity-100
        data-[state=closed]:max-h-0 data-[state=closed]:opacity-0"
                        >
                            <div className="text-base lg:text-lg text-muted-foreground leading-relaxed pt-4 font-manrope">
                                {
                                    ins.body?.length ? ins.body : <Minus className="text-primary text-xl" />
                                }
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </div>
	);
};

export default DrugInstructionAccordion
