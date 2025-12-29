import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Label, Switch } from "@/components";
import { Showcase } from "../card-overview";

export const SwitchShowcases = () => {
  const { t } = useTranslation();
  const [checked, setChecked] = useState<boolean>();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8 lg:gap-10 justify-items-center">
      <Showcase title={t("switchView.default")} size="sm">
        <Switch />
      </Showcase>

      <Showcase title={t("switchView.withLabel")} size="sm">
        <div className="flex items-center gap-3">
          <Switch id="enable-feature" />
          <Label htmlFor="enable-feature" className="text-sm md:text-base">
            {t("switchView.enableFeature")}
          </Label>
        </div>
      </Showcase>

      <Showcase title={t("switchView.disabled")} size="sm">
        <div className="flex items-center gap-3">
          <Switch id="enable-feature-disabled" disabled />
          <Label
            htmlFor="enable-feature-disabled"
            className="text-sm md:text-base"
          >
            {t("switchView.enableFeature")}
          </Label>
        </div>
      </Showcase>

      <Showcase title={t("switchView.colors")} size="sm">
        <div className="flex flex-wrap items-center gap-3">
          <Switch defaultChecked />
          <Switch
            defaultChecked
            className="data-[state=checked]:bg-green-500"
          />
          <Switch
            defaultChecked
            className="data-[state=checked]:bg-indigo-500"
          />
          <Switch defaultChecked className="data-[state=checked]:bg-rose-500" />
        </div>
      </Showcase>

      <Showcase title={t("switchView.sizes")} size="sm">
        <div className="flex flex-wrap items-center gap-3">
          <Switch defaultChecked />
          <Switch
            defaultChecked
            className="h-5 w-9 md:h-6 md:w-10"
            thumbClassName="h-4 w-4 md:h-5 md:w-5"
          />
          <Switch
            defaultChecked
            className="h-6 w-11 md:h-7 md:w-12"
            thumbClassName="h-5 w-5 md:h-6 md:w-6 data-[state=checked]:translate-x-5"
          />
          <Switch
            defaultChecked
            className="h-7 w-13 md:h-8 md:w-14"
            thumbClassName="h-6 w-6 md:h-7 md:w-7 data-[state=checked]:translate-x-6"
          />
        </div>
      </Showcase>

      <Showcase title={t("switchView.controlled")} size="sm">
        <Switch checked={checked} onCheckedChange={setChecked} />
      </Showcase>
    </div>
  );
};
