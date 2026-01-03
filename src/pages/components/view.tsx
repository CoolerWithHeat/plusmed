import { MoveLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Button, Tabs, TabsContent, TabsList, TabsTrigger } from "@/components";
import { useQueryParamUtils } from "@/hooks/use-query-param-utils";
import UIBlocks from "./_components/blocks";
import ExternalSource from "./_components/external-sources";
import FormPart from "./_components/form-elements-view";
import UiPart from "./_components/ui-part";

export default function ComponentsView() {
  const { t } = useTranslation();
  const { addQueryParams, queryParams } = useQueryParamUtils();

  const current = queryParams.current || "ui-part";

  const navigate = useNavigate();

  return (
    <Tabs
      className="m-4"
      defaultValue={current}
      onValueChange={(selected) => addQueryParams({ current: selected })}
    >
      <div className="flex items-center gap-2">
        <Button
          onClick={() => navigate(-1)}
          size="icon-sm"
          className="rounded-full"
        >
          <MoveLeft size={16} />
        </Button>
        <TabsList>
          <TabsTrigger value="ui-part">
            {t("componentsView.uiPart")}
          </TabsTrigger>
          <TabsTrigger value="form-part">
            {t("componentsView.formPart")}
          </TabsTrigger>
          <TabsTrigger value="external-sources">
            {t("componentsView.externalSources")}
          </TabsTrigger>
          <TabsTrigger value="blocks">{t("componentsView.blocks")}</TabsTrigger>
        </TabsList>
      </div>

      <TabsContent value="ui-part">
        <UiPart />
      </TabsContent>
      <TabsContent value="form-part">
        <FormPart />
      </TabsContent>
      <TabsContent value="external-sources">
        <ExternalSource />
      </TabsContent>
      <TabsContent value="blocks">
        <UIBlocks />
      </TabsContent>
    </Tabs>
  );
}
