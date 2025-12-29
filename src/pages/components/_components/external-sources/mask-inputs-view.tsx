import * as React from "react";
import { useTranslation } from "react-i18next";
import { Label } from "@/components/ui/label";
import { MaskInput } from "@/components/ui/mask-input";
import { Showcase } from "../card-overview";
import { UsageWithForm } from "../usage-with-form";

interface Input {
  phone: string;
  date: string;
  dollar: string;
  euro: string;
  creditCard: string;
  percentage: string;
}

export function MaskInputDemo() {
  const { t } = useTranslation();
  const id = React.useId();
  const [input, setInput] = React.useState<Input>({
    phone: "",
    date: "",
    dollar: "",
    euro: "",
    creditCard: "",
    percentage: "",
  });

  const onValueChange = React.useCallback(
    (field: keyof Input) => (maskedValue: string) => {
      setInput((prev) => ({
        ...prev,
        [field]: maskedValue,
      }));
    },
    []
  );

  return (
    <div className="grid w-full gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      <Showcase title={t("maskInput.default")} size="md">
        <div className="flex flex-col gap-2">
          <Label htmlFor={`${id}-phone`}>{t("maskInput.phoneNumber")}</Label>
          <MaskInput
            id={`${id}-phone`}
            mask="phone"
            placeholder={t("maskInput.enterPhoneNumber")}
            value={input.phone}
            onValueChange={onValueChange("phone")}
          />
          <p className="text-muted-foreground text-sm">
            {t("maskInput.enterPhoneWithAreaCode")}
          </p>
        </div>
      </Showcase>

      <Showcase title={t("maskInput.default")} size="md">
        <div className="flex flex-col gap-2">
          <Label htmlFor={`${id}-date`}>{t("maskInput.birthDate")}</Label>
          <MaskInput
            id={`${id}-date`}
            mask="date"
            placeholder={t("maskInput.enterBirthDate")}
            value={input.date}
            onValueChange={onValueChange("date")}
          />
          <p className="text-muted-foreground text-sm">
            {t("maskInput.enterBirthDate")}
          </p>
        </div>
      </Showcase>

      <Showcase title={t("maskInput.default")} size="md">
        <div className="flex flex-col gap-2">
          <Label htmlFor={`${id}-dollar`}>{t("maskInput.currency")}</Label>
          <MaskInput
            id={`${id}-dollar`}
            mask="currency"
            placeholder={t("maskInput.currencyPlaceholder")}
            value={input.dollar}
            onValueChange={onValueChange("dollar")}
          />
          <p className="text-muted-foreground text-sm">
            {t("maskInput.enterCurrency")}
          </p>
        </div>
      </Showcase>

      <Showcase title={t("maskInput.default")} size="md">
        <div className="flex flex-col gap-2">
          <Label htmlFor={`${id}-euro`}>{t("maskInput.currencyGerman")}</Label>
          <MaskInput
            id={`${id}-euro`}
            mask="currency"
            currency="EUR"
            locale="de-DE"
            placeholder={t("maskInput.euroPlaceholder")}
            value={input.euro}
            onValueChange={onValueChange("euro")}
          />
          <p className="text-muted-foreground text-sm">
            {t("maskInput.enterCurrency")}
          </p>
        </div>
      </Showcase>

      <Showcase title={t("maskInput.default")} size="md">
        <div className="flex flex-col gap-2">
          <Label htmlFor={`${id}-creditCard`}>
            {t("maskInput.creditCard")}
          </Label>
          <MaskInput
            id={`${id}-creditCard`}
            mask="creditCard"
            placeholder={t("maskInput.enterCreditCard")}
            value={input.creditCard}
            onValueChange={onValueChange("creditCard")}
          />
          <p className="text-muted-foreground text-sm">
            {t("maskInput.enterCreditCard")}
          </p>
        </div>
      </Showcase>

      <Showcase title={t("maskInput.default")} size="md">
        <div className="flex flex-col gap-2">
          <Label htmlFor={`${id}-percentage`}>
            {t("maskInput.percentage")}
          </Label>
          <MaskInput
            id={`${id}-percentage`}
            mask="percentage"
            placeholder={t("maskInput.percentagePlaceholder")}
            min={0}
            max={100}
            value={input.percentage}
            onValueChange={onValueChange("percentage")}
          />
          <p className="text-muted-foreground text-sm">
            {t("maskInput.enterPercentage")}
          </p>
        </div>
      </Showcase>

      <Showcase title={t("maskInput.ratingView")}>
        <UsageWithForm />
      </Showcase>
    </div>
  );
}
