import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  MultiSelect,
  MultiSelectContent,
  MultiSelectGroup,
  MultiSelectItem,
  MultiSelectTrigger,
  MultiSelectValue,
} from "@/components/ui/multi-select";
import { Showcase } from "../card-overview";
import CalendarShowcases, { DatePickerShowcases } from "./date-selection-view";
import InputShowcases, { TextareaShowcases } from "./inputs-view";
import NumberInputShowcases from "./number-inputs-view";
import InputOTPShowcases from "./otp-views";
import { schema, type schemaType } from "./schema";
import { SwitchShowcases } from "./user-toggle-between-elements";

const FormPart = () => {
  const form = useForm<schemaType>({
    resolver: zodResolver(schema),
    defaultValues: {
      email: "hello@example.com",
    },
    mode: "onBlur",
  });

  const onSubmit = (data: schemaType) => {
    console.log(data);
  };

  return (
    <div className="w-full pb-24">
      <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-8 md:mb-12">
        Form Components
      </h1>
      <div className="w-full px-4 md:px-8 lg:px-10 py-8 md:py-12 lg:py-14 flex flex-col gap-8 md:gap-10 ">
        <Section title="Input">
          <InputShowcases form={form} onSubmit={onSubmit} />
        </Section>

        <Section title="Input OTP">
          <InputOTPShowcases />
        </Section>

        <Section title="Text Area">
          <TextareaShowcases />
        </Section>

        <Section title="Switch">
          <SwitchShowcases />
        </Section>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          <Section title="Number Input">
            <NumberInputShowcases />
          </Section>

          <Section title="Calendar">
            <CalendarShowcases />
          </Section>

       <div className="flex flex-col space-y-3">
		   <Section title="Date Picker">
            <DatePickerShowcases />
          </Section>

          <Section title="Multi Select">
            <div className="grid grid-cols-1 gap-6 md:gap-8 lg:gap-10 justify-items-center">
              <Showcase title="Multi Select" size="lg">
                <div className="flex flex-col gap-3 w-full max-w-md">
                  <MultiSelect>
                    <MultiSelectTrigger className="w-full">
                      <MultiSelectValue placeholder="Select frameworks..." />
                    </MultiSelectTrigger>
                    <MultiSelectContent>
                      <MultiSelectGroup>
                        <MultiSelectItem value="next.js">
                          Next.js
                        </MultiSelectItem>
                        <MultiSelectItem value="sveltekit">
                          SvelteKit
                        </MultiSelectItem>
                        <MultiSelectItem value="astro">Astro</MultiSelectItem>
                        <MultiSelectItem value="vue">Vue.js</MultiSelectItem>
                      </MultiSelectGroup>
                    </MultiSelectContent>
                  </MultiSelect>
                </div>
              </Showcase>
            </div>
          </Section>
	   </div>
        </div>
      </div>
    </div>
  );
};

export default FormPart;

interface SectionProps {
  title: string;
  children: React.ReactNode;
}

const Section = ({ title, children }: SectionProps) => (
  <div>
    <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-center mb-6 md:mb-8">
      {title}
    </h2>
    {children}
  </div>
);
