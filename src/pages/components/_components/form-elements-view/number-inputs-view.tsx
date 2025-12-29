import { useTranslation } from "react-i18next";
import { Label } from "@/components";
import { NumberInput } from "@/components/ui/number-input";
import { Showcase } from "../card-overview";

const NumberInputShowcases = () => {
  const { t } = useTranslation();
  return (
    <div className="grid grid-cols-1 gap-6 md:gap-8 lg:gap-10 justify-items-center">
      <Showcase title={t("numberInput.title")} size="lg">
        <div className="flex flex-col gap-4 rounded-md border border-border w-full max-w-md p-4 md:p-6">
          <Label htmlFor="minMaxInput" className="text-sm md:text-base">
            {t("numberInput.withMinMax")}
          </Label>
          <NumberInput
            id="minMaxInput"
            placeholder={t("numberInput.enterNumber")}
            min={10}
            max={100}
            defaultValue={10}
          />

          <Label htmlFor="suffixPreffixInput" className="text-sm md:text-base">
            {t("numberInput.withSuffixPrefix")}
          </Label>

          <NumberInput
            id="suffixPreffixInput"
            placeholder={t("numberInput.amount")}
            prefix="$"
            suffix=" USD"
            defaultValue={100}
          />

          <Label htmlFor="decimalInput" className="text-sm md:text-base">
            {t("numberInput.withDecimals")}
          </Label>

          <NumberInput
            id="decimalInput"
            placeholder={t("numberInput.enterDecimalNumber")}
            decimalScale={2}
          />

          <Label htmlFor="stepper" className="text-sm md:text-base">
            {t("numberInput.withStepper")}
          </Label>

          <NumberInput
            id="stepper"
            placeholder={t("numberInput.stepBy5")}
            stepper={5}
          />

          <Label htmlFor="formatting" className="text-sm md:text-base">
            {t("numberInput.withFormatting")}
          </Label>

          <NumberInput
            id="formatting"
            placeholder={t("numberInput.formatting")}
            thousandSeparator={","}
          />
        </div>
      </Showcase>
    </div>
  );
};

export default NumberInputShowcases;
