import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components";
import { ChevronRight, Minus } from "lucide-react";
import { useTranslation } from "react-i18next";

const DrugInstructionAccordion = ({data}: {data: { title: string, body: string }[]}) => {
    const { t } = useTranslation()
    
	return (
        <div className="space-y-4 my-8">
            <h1 className={"text-foreground text-xl font-semibold font-montserrat "}>
					{t(`landing-parts.pages.drugs.instruction`)}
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
                        className="overflow-hidden bg-muted-400 shadow-sm rounded-lg transition-all duration-300 border border-red-300 dark:border-red-700 !border-b !mb-0"
                    >
                        <AccordionTrigger
                            trigger={
                                <div className="flex-shrink-0">
                                    <div className="p-1 lg:p-2 rounded-full flex items-center justify-center transition-colors duration-200 bg-[hsl(348,81%,94%) dark:bg-red-300">
                                        <ChevronRight className="size-4 ls:size-5 text-primary transition-transform duration-500 ease-out group-data-[state=open]:rotate-90" />
                                    </div>
                                </div>
                            }
                            className="w-full flex justify-between items-center py-4 px-6 lg:p-6 md:p-8 text-left transition-colors duration-200 group hover:no-underline"
                        >
                            <span className="text-lg font-semibold text-foreground pr-4 group-hover:text-primary transition-colors font-title">
                                {ins.title}
                            </span>
                        </AccordionTrigger>
                        <AccordionContent
                            className="px-4 lg:px-8 pb-6 lg:pb-8 bg-muted/20 overflow-hidden
        transition-all duration-700 ease-out
        data-[state=open]:max-h-[1000px] data-[state=open]:opacity-100
        data-[state=closed]:max-h-0 data-[state=closed]:opacity-0"
                        >
                            <div className="text-sm text-muted-foreground leading- pt-4 font-montserrat font-medium">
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
